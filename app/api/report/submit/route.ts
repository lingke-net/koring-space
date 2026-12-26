import { NextResponse } from "next/server";
import {
  ACCOUNT_URL,
  OAUTH_CLIENT_ID,
  OAUTH_CLIENT_SECRET,
  SESSION_COOKIE,
  SESSION_COOKIE_OPTIONS,
  SESSION_SECRET,
  encodeReportSession,
  getReportSession,
  refreshSessionToken,
  type ReportSession,
} from "@/lib/report-auth";
import { getReportForm, validateReportFields } from "@/lib/report-forms";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 日志内容上限：512 KB（与 Account 的 report_submit 校验一致，按 UTF-8 字节计） */
const MAX_LOG_BYTES = 524288;
/** 幂等键：8..100 个安全字符；不合法时省略该字段，而不是拒绝有效提交 */
const CLIENT_REQUEST_ID_PATTERN = /^[A-Za-z0-9._:-]{8,100}$/;
const TITLE_MAX_LENGTH = 200;
const REFRESH_THRESHOLD_MS = 60 * 1000;
const ACCOUNT_TIMEOUT_MS = 15_000;

function jsonResponse(payload: unknown, status = 200): NextResponse {
  return NextResponse.json(payload, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function fail(status: number, code: string, message: string): NextResponse {
  return jsonResponse({ ok: false, error: { code, message } }, status);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** 若本次请求刷新过 token，就把新会话写回 Cookie（无论提交结果如何） */
function attachRefreshedSession(
  response: NextResponse,
  refreshed: ReportSession | null,
): NextResponse {
  if (!refreshed) return response;
  const encoded = encodeReportSession(refreshed);
  if (encoded) {
    response.cookies.set(SESSION_COOKIE, encoded, SESSION_COOKIE_OPTIONS);
  }
  return response;
}

/**
 * POST /api/report/submit
 *
 * 以当前签名会话中的 Koring Account 身份把报告提交到 Account 的
 * `/api/v1/reports`。Space 只转发表单数据，从不转发任何 user_id ——
 * 报告归属完全由 Account 根据 Bearer token 判定。
 */
export async function POST(request: Request) {
  // 1) 必须已授权（先于读取/校验 body，未授权一律 401）
  const session = await getReportSession();
  if (!session) {
    return fail(401, "auth_required", "请先使用 Koring Account 授权");
  }

  // 2) 解析 JSON body
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!isRecord(parsed)) {
      return fail(400, "invalid_request", "请求体必须是 JSON 对象");
    }
    body = parsed;
  } catch {
    return fail(400, "invalid_request", "请求体不是有效的 JSON");
  }

  // 3) 查找表单（namespace + formId）
  const namespace = typeof body.namespace === "string" ? body.namespace : "";
  const formId = typeof body.formId === "string" ? body.formId : "";
  const form = namespace && formId ? getReportForm(namespace, formId) : undefined;
  if (!form) {
    return fail(400, "invalid_form_key", "表单已下线");
  }

  // 4) 校验字段
  const rawData = body.data;
  if (rawData !== undefined && rawData !== null && !isRecord(rawData)) {
    return fail(400, "invalid_request", "提交内容格式不正确");
  }
  const validated = validateReportFields(
    form,
    isRecord(rawData) ? rawData : {},
  );
  if (!validated.ok) {
    return fail(400, "invalid_request", validated.message);
  }
  const values = validated.values;

  // 5) 日志内容 / 日志文件名（仅当表单声明了 type='log' 字段时才生效）
  const logField = form.fields.find((field) => field.type === "log");
  let logContent: string | null = null;
  let logFileName: string | null = null;
  if (logField) {
    const rawLog = body.logContent;
    if (rawLog !== undefined && rawLog !== null) {
      if (typeof rawLog !== "string") {
        return fail(400, "invalid_request", "日志内容格式不正确");
      }
      if (Buffer.byteLength(rawLog, "utf8") > MAX_LOG_BYTES) {
        return fail(413, "payload_too_large", "日志超过 512 KB");
      }
      if (rawLog.trim().length > 0) logContent = rawLog;
    }
    if (logField.required && !logContent) {
      return fail(400, "invalid_request", `请上传「${logField.label}」`);
    }

    const rawName = body.logFileName;
    if (typeof rawName === "string") {
      const trimmedName = rawName.trim();
      if (trimmedName) logFileName = trimmedName.slice(0, 200);
    }
  }

  // 6) 幂等键：客户端每次提交生成 UUID；不合法时省略（交给 Account 不去重）
  const rawRequestId = body.clientRequestId;
  const clientRequestId =
    typeof rawRequestId === "string" &&
    CLIENT_REQUEST_ID_PATTERN.test(rawRequestId)
      ? rawRequestId
      : null;

  // 7) access token 60 秒内过期且持有 refresh token → 先刷新（失败则视为会话过期）
  let accessToken = session.accessToken;
  let refreshedSession: ReportSession | null = null;
  if (
    session.expiresAt - Date.now() <= REFRESH_THRESHOLD_MS &&
    session.refreshToken
  ) {
    if (!OAUTH_CLIENT_ID || !OAUTH_CLIENT_SECRET || !SESSION_SECRET) {
      return fail(
        500,
        "oauth_not_configured",
        "授权配置未完成，请联系站点管理员。",
      );
    }

    const refreshed = await refreshSessionToken(session.refreshToken);
    if (!refreshed.ok) {
      const expired = fail(
        401,
        "session_expired",
        "授权已过期，请重新授权",
      );
      expired.cookies.set(SESSION_COOKIE, "", {
        ...SESSION_COOKIE_OPTIONS,
        maxAge: 0,
      });
      return expired;
    }

    accessToken = refreshed.data.access_token;
    refreshedSession = {
      ...session,
      accessToken,
      refreshToken: refreshed.data.refresh_token ?? session.refreshToken,
      expiresAt: Date.now() + refreshed.data.expires_in * 1000,
      scope: refreshed.data.scope || session.scope,
    };
  }

  // 8) 组装发往 Account 的 payload（不包含任何 user_id / 用户身份字段）
  const titleValue = values.title;
  const title =
    typeof titleValue === "string" && titleValue.trim()
      ? titleValue.trim().slice(0, TITLE_MAX_LENGTH)
      : form.title.slice(0, TITLE_MAX_LENGTH);

  const metadata: Record<string, unknown> = {
    formId: form.id,
    namespace,
    formVersion: 1,
  };
  if (logFileName) metadata.log_file_name = logFileName;
  metadata.origin = "space";

  // Account 的 schema 要求 log_content 为 string、client_request_id 为
  // string（可选）：无日志时传空串，无幂等键时省略字段，绝不传 null。
  // 其余字段均为 string / 对象（fields 的值经校验为 string|number|boolean），
  // metadata.log_file_name 已在上方按需添加，无其他 null。
  const payload: Record<string, unknown> = {
    kind: form.kind,
    form_key: form.formKey,
    title,
    fields: values,
    log_content: logContent ?? "",
    metadata,
  };
  if (clientRequestId) payload.client_request_id = clientRequestId;

  // 9) 转发到 Account
  let accountResponse: Response;
  try {
    accountResponse = await fetch(`${ACCOUNT_URL}/api/v1/reports`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(ACCOUNT_TIMEOUT_MS),
    });
  } catch {
    return attachRefreshedSession(
      fail(502, "account_unavailable", "提交服务暂不可用，请稍后重试"),
      refreshedSession,
    );
  }

  // 10) 尽量原样转发 Account 的状态码与 JSON；非 JSON 一律 502 account_error
  let rawBody: string;
  try {
    rawBody = await accountResponse.text();
  } catch {
    return attachRefreshedSession(
      fail(502, "account_unavailable", "提交服务暂不可用，请稍后重试"),
      refreshedSession,
    );
  }

  let accountJson: unknown;
  try {
    accountJson = JSON.parse(rawBody);
  } catch {
    return attachRefreshedSession(
      fail(502, "account_error", "提交失败，请稍后再试"),
      refreshedSession,
    );
  }

  const status =
    accountResponse.status >= 200 && accountResponse.status <= 599
      ? accountResponse.status
      : 502;
  const response = jsonResponse(accountJson, status);
  return attachRefreshedSession(response, refreshedSession);
}

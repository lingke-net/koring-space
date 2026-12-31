/**
 * Koring Space —— 报告系统的服务端鉴权工具（仅可在服务端引用）
 *
 * 职责：
 *   - 与 Koring Account 的 OAuth 2.0（Authorization Code + PKCE）交互
 *   - 把 access token / refresh token / 用户信息放进 HMAC-SHA256 签名的 httpOnly Cookie
 *   - 校验回调 state（同样签名，短有效期）
 *
 * 本文件会读取服务端环境变量并使用 node:crypto；不要从 Client Component
 * 直接 import（只允许 `import type` 引用 ReportUser 类型）。
 */
import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";

/* -------------------------------------------------------------------------- */
/*                                  常量与类型                                  */
/* -------------------------------------------------------------------------- */

export const ACCOUNT_URL = (
  process.env.KORING_ACCOUNT_URL || "https://account.koring.space"
).replace(/\/+$/, "");
export const OAUTH_CLIENT_ID = process.env.KORING_OAUTH_CLIENT_ID || "";
export const OAUTH_CLIENT_SECRET = process.env.KORING_OAUTH_CLIENT_SECRET || "";
export const SESSION_SECRET = process.env.KORING_REPORT_SESSION_SECRET || "";
export const SESSION_COOKIE = "koring_report_session";
export const STATE_COOKIE = "koring_report_oauth";

/** 申请的最小权限集：身份、昵称/邮箱/头像、代表用户提交报告 */
export const REPORT_OAUTH_SCOPE = "openid profile report:submit";

/** 会话 Cookie 有效期：30 天 */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30;
/** OAuth state Cookie 有效期：10 分钟 */
export const STATE_MAX_AGE = 600;

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE,
};

export const STATE_COOKIE_OPTIONS = {
  ...SESSION_COOKIE_OPTIONS,
  maxAge: STATE_MAX_AGE,
};

export type ReportUser = {
  sub: string;
  name: string;
  email: string;
  picture: string;
};

export type ReportSession = {
  accessToken: string;
  refreshToken: string | null;
  /** 毫秒时间戳 */
  expiresAt: number;
  user: ReportUser;
  scope: string;
};

/** OAuth state Cookie 的签名载荷（exp 由 encodeOAuthState 自动写入） */
export type OAuthStatePayload = {
  state: string;
  verifier: string;
  next: string;
};

export type OAuthState = OAuthStatePayload & {
  /** 毫秒时间戳 */
  exp: number;
};

export type ReportTokens = {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string | null;
  scope: string;
};

export type AccountResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number | null; error: string | null; message: string };

/* -------------------------------------------------------------------------- */
/*                              HMAC 签名 Cookie 编解码                         */
/* -------------------------------------------------------------------------- */

function signPayload(encodedPayload: string): string | null {
  if (!SESSION_SECRET) return null;
  return createHmac("sha256", SESSION_SECRET)
    .update(encodedPayload)
    .digest("base64url");
}

/** base64url(JSON) + "." + HMAC-SHA256(base64url) */
function encodeSignedPayload(payload: unknown): string | null {
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const signature = signPayload(body);
  if (!signature) return null;
  return `${body}.${signature}`;
}

function decodeSignedPayload(value: string | null | undefined): unknown | null {
  if (!value || !SESSION_SECRET) return null;
  const parts = value.split(".");
  if (parts.length !== 2) return null;
  const [body, signature] = parts;
  if (!body || !signature) return null;

  const expected = signPayload(body);
  if (!expected) return null;

  const providedBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (providedBuf.length !== expectedBuf.length) return null;
  try {
    if (!timingSafeEqual(providedBuf, expectedBuf)) return null;
  } catch {
    return null;
  }

  try {
    const json = Buffer.from(body, "base64url").toString("utf8");
    return JSON.parse(json) as unknown;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringOr(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

/**
 * 编码报告会话 Cookie 值。
 * SESSION_SECRET 为空或值为空时返回 null（失败关闭，不签发未签名会话）。
 */
export function encodeReportSession(session: ReportSession): string | null {
  if (!SESSION_SECRET) return null;
  return encodeSignedPayload({
    accessToken: session.accessToken,
    refreshToken: session.refreshToken,
    expiresAt: session.expiresAt,
    user: {
      sub: session.user.sub,
      name: session.user.name,
      email: session.user.email,
      picture: session.user.picture,
    },
    scope: session.scope,
  });
}

/** 解码并校验报告会话 Cookie；签名错误、结构非法或已过期都返回 null */
export function decodeReportSession(
  value: string | null | undefined,
): ReportSession | null {
  if (!value || !SESSION_SECRET) return null;
  // 快速拒绝明显不是签名的输入（仍会走完整校验）
  if (!value.includes(".")) return null;

  const payload = decodeSignedPayload(value);
  if (!isRecord(payload)) return null;

  const accessToken = payload.accessToken;
  const refreshToken = payload.refreshToken;
  const expiresAt = payload.expiresAt;
  const scope = payload.scope;
  const user = payload.user;

  if (typeof accessToken !== "string" || !accessToken) return null;
  if (
    refreshToken !== null &&
    refreshToken !== undefined &&
    typeof refreshToken !== "string"
  ) {
    return null;
  }
  if (
    typeof expiresAt !== "number" ||
    !Number.isFinite(expiresAt) ||
    expiresAt <= Date.now()
  ) {
    return null;
  }
  if (typeof scope !== "string") return null;
  if (!isRecord(user)) return null;
  if (typeof user.sub !== "string" || !user.sub) return null;

  return {
    accessToken,
    refreshToken:
      typeof refreshToken === "string" && refreshToken ? refreshToken : null,
    expiresAt,
    user: {
      sub: user.sub,
      name: stringOr(user.name, "Koring 用户"),
      email: stringOr(user.email, ""),
      picture: stringOr(user.picture, ""),
    },
    scope,
  };
}

/** 编码 OAuth state Cookie 值（10 分钟有效） */
export function encodeOAuthState(payload: OAuthStatePayload): string | null {
  if (!SESSION_SECRET) return null;
  return encodeSignedPayload({
    state: payload.state,
    verifier: payload.verifier,
    next: payload.next,
    exp: Date.now() + STATE_MAX_AGE * 1000,
  });
}

/** 解码 OAuth state Cookie；签名错误、结构非法或已过期返回 null */
export function decodeOAuthState(
  value: string | null | undefined,
): OAuthState | null {
  if (!value || !SESSION_SECRET) return null;

  const payload = decodeSignedPayload(value);
  if (!isRecord(payload)) return null;

  const { state, verifier, next, exp } = payload;
  if (typeof state !== "string" || !state) return null;
  if (typeof verifier !== "string" || !verifier) return null;
  if (typeof next !== "string") return null;
  if (typeof exp !== "number" || !Number.isFinite(exp) || exp <= Date.now()) {
    return null;
  }

  return { state, verifier, next, exp };
}

/* -------------------------------------------------------------------------- */
/*                                安全 next 路径                                 */
/* -------------------------------------------------------------------------- */

/**
 * 校验授权完成后的回跳地址。只接受站内 `/report` 与 `/testing` 路径：
 *  - 不能以 `//` 开头，不能含反斜杠或控制字符（避免开放重定向）
 * 返回安全路径，否则返回 fallback。
 */
export function sanitizeSiteNext(
  value: string | null | undefined,
  fallback = "/report",
): string {
  if (!value || typeof value !== "string") return fallback;
  if (value.length > 2048) return fallback;
  if (value.startsWith("//")) return fallback;
  if (/[\\\u0000-\u001f\u007f]/.test(value)) return fallback;
  for (const prefix of ["/report", "/testing"]) {
    if (!value.startsWith(prefix)) continue;
    const nextChar = value.charAt(prefix.length);
    if (!nextChar || nextChar === "/" || nextChar === "?" || nextChar === "#") {
      return value;
    }
  }
  return fallback;
}

export function sanitizeReportNext(
  value: string | null | undefined,
  fallback = "/report",
): string {
  return sanitizeSiteNext(value, fallback);
}

/* -------------------------------------------------------------------------- */
/*                                   Cookie 读取                                */
/* -------------------------------------------------------------------------- */

/** 读取并校验当前请求的会话 Cookie（Next 16 的 cookies() 是 async） */
export async function getReportSession(): Promise<ReportSession | null> {
  try {
    const store = await cookies();
    return decodeReportSession(store.get(SESSION_COOKIE)?.value);
  } catch {
    // 非请求上下文（例如构建期）或 cookies() 不可用时按未授权处理
    return null;
  }
}

/** 读取并校验 OAuth state Cookie */
export async function getOAuthStateCookie(): Promise<OAuthState | null> {
  try {
    const store = await cookies();
    return decodeOAuthState(store.get(STATE_COOKIE)?.value);
  } catch {
    return null;
  }
}

/* -------------------------------------------------------------------------- */
/*                               请求 origin / PKCE                            */
/* -------------------------------------------------------------------------- */

/**
 * 推导 Space 对外 origin（用于 redirect_uri 与回跳）。
 * 优先级：KORING_SPACE_URL > x-forwarded-proto + x-forwarded-host/host > request.url。
 * start 与 callback 必须使用同一规则，保证 redirect_uri 一致。
 */
export function spaceOrigin(request: Request): string {
  const configured = (process.env.KORING_SPACE_URL || "").trim();
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // 配置非法时回退到请求信息
    }
  }

  const requestUrl = new URL(request.url);
  const headers = request.headers;

  const forwardedHost = (headers.get("x-forwarded-host") || "")
    .split(",")[0]
    ?.trim();
  const host =
    forwardedHost || (headers.get("host") || "").trim() || requestUrl.host;

  const forwardedProto = (headers.get("x-forwarded-proto") || "")
    .split(",")[0]
    ?.trim()
    .toLowerCase();
  const proto =
    forwardedProto === "http" || forwardedProto === "https"
      ? forwardedProto
      : requestUrl.protocol.replace(/:$/, "");

  return `${proto}://${host}`;
}

/** 生成 PKCE 对：verifier = 32 字节 base64url；challenge = sha256(verifier) base64url（无 padding） */
export function createPkcePair(): {
  verifier: string;
  challenge: string;
  method: "S256";
} {
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256")
    .update(verifier, "utf8")
    .digest("base64url");
  return { verifier, challenge, method: "S256" };
}

/* -------------------------------------------------------------------------- */
/*                                Account OAuth 交互                           */
/* -------------------------------------------------------------------------- */

const ACCOUNT_TIMEOUT_MS = 15_000;

/**
 * 构造 Account 授权页地址。
 * `origin` 可选：覆盖 Account 的 origin（默认使用 ACCOUNT_URL，主要便于测试/联调）。
 */
export function buildAuthorizeUrl({
  redirectUri,
  state,
  challenge,
  origin,
}: {
  redirectUri: string;
  state: string;
  challenge: string;
  origin?: string;
}): string {
  const base = (origin || ACCOUNT_URL).replace(/\/+$/, "");
  const params = new URLSearchParams();
  params.set("response_type", "code");
  params.set("client_id", OAUTH_CLIENT_ID);
  params.set("redirect_uri", redirectUri);
  params.set("scope", REPORT_OAUTH_SCOPE);
  params.set("state", state);
  params.set("code_challenge", challenge);
  params.set("code_challenge_method", "S256");
  // URLSearchParams 会把空格编码为 "+"，这里还原为 %20，并让 `report:submit`
  // 中的冒号保持字面量（与契约里的示例完全一致）。
  const query = params
    .toString()
    .replace(/\+/g, "%20")
    .replace(/%3A/gi, ":");
  return `${base}/oauth/authorize?${query}`;
}

/** 所有 Account 请求统一的 fetch 包装：no-store + 15s 超时 + 尽量解析 JSON */
async function accountRequest(
  path: string,
  init: RequestInit,
): Promise<{ status: number; data: unknown } | null> {
  try {
    const response = await fetch(`${ACCOUNT_URL}${path}`, {
      ...init,
      cache: "no-store",
      signal: AbortSignal.timeout(ACCOUNT_TIMEOUT_MS),
      headers: {
        Accept: "application/json",
        ...(init.headers || {}),
      },
    });
    let data: unknown = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    return { status: response.status, data };
  } catch {
    // 网络错误 / 超时 / DNS 失败
    return null;
  }
}

function accountFailure(
  status: number | null,
  data: unknown,
  fallback: string,
): Extract<AccountResult<never>, { ok: false }> {
  const record = isRecord(data) ? data : null;
  let error: string | null = null;
  let message = "";

  if (record) {
    if (typeof record.error === "string") error = record.error;
    if (typeof record.error_description === "string") {
      message = record.error_description;
    } else if (isRecord(record.error)) {
      if (typeof record.error.code === "string") error = record.error.code;
      if (typeof record.error.message === "string") {
        message = record.error.message;
      }
    } else if (typeof record.message === "string") {
      message = record.message;
    }
  }

  return { ok: false, status, error, message: message || fallback };
}

function parseTokenPayload(data: unknown): ReportTokens | null {
  if (!isRecord(data)) return null;
  const accessToken = data.access_token;
  if (typeof accessToken !== "string" || !accessToken) return null;

  const rawExpires = data.expires_in;
  const expiresIn =
    typeof rawExpires === "number"
      ? rawExpires
      : typeof rawExpires === "string"
        ? Number(rawExpires)
        : NaN;
  if (!Number.isFinite(expiresIn) || expiresIn < 0) return null;

  return {
    access_token: accessToken,
    token_type:
      typeof data.token_type === "string" && data.token_type
        ? data.token_type
        : "Bearer",
    expires_in: Math.floor(expiresIn),
    refresh_token:
      typeof data.refresh_token === "string" && data.refresh_token
        ? data.refresh_token
        : null,
    scope: typeof data.scope === "string" ? data.scope : "",
  };
}

async function requestTokens(
  form: URLSearchParams,
  failureMessage: string,
): Promise<AccountResult<ReportTokens>> {
  const result = await accountRequest("/api/v1/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
  });
  if (!result) {
    return {
      ok: false,
      status: null,
      error: "network_error",
      message: "无法连接 Koring Account，或请求超时",
    };
  }
  const tokens = parseTokenPayload(result.data);
  if (result.status < 200 || result.status >= 300 || !tokens) {
    return accountFailure(result.status, result.data, failureMessage);
  }
  return { ok: true, data: tokens };
}

/** 用授权码 + PKCE verifier 换取 token（confidential client，带 client_secret） */
export async function exchangeCode({
  code,
  verifier,
  redirectUri,
}: {
  code: string;
  verifier: string;
  redirectUri: string;
}): Promise<AccountResult<ReportTokens>> {
  const form = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    client_id: OAUTH_CLIENT_ID,
    client_secret: OAUTH_CLIENT_SECRET,
    code_verifier: verifier,
  });
  return requestTokens(form, "Koring Account 令牌接口返回异常");
}

/** 使用 refresh token 刷新（Account 每次刷新都会轮换 refresh token） */
export async function refreshSessionToken(
  refreshToken: string,
): Promise<AccountResult<ReportTokens>> {
  const form = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: OAUTH_CLIENT_ID,
    client_secret: OAUTH_CLIENT_SECRET,
  });
  return requestTokens(form, "Koring Account 刷新令牌失败");
}

/** 读取 userinfo 并映射成 ReportUser；缺少 sub 视为失败 */
export async function fetchUserinfo(
  accessToken: string,
): Promise<AccountResult<ReportUser>> {
  const result = await accountRequest("/api/v1/oauth/userinfo", {
    method: "GET",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!result) {
    return {
      ok: false,
      status: null,
      error: "network_error",
      message: "无法连接 Koring Account，或请求超时",
    };
  }
  if (result.status < 200 || result.status >= 300) {
    return accountFailure(
      result.status,
      result.data,
      "Koring Account 用户信息接口返回异常",
    );
  }

  const record = isRecord(result.data) ? result.data : null;
  const rawSub = record?.sub;
  const sub =
    typeof rawSub === "string"
      ? rawSub
      : typeof rawSub === "number"
        ? String(rawSub)
        : "";
  if (!sub) {
    return {
      ok: false,
      status: result.status,
      error: "invalid_userinfo",
      message: "Koring Account 用户信息缺少 sub",
    };
  }

  const pick = (key: string): string =>
    record && typeof record[key] === "string" ? (record[key] as string) : "";

  return {
    ok: true,
    data: {
      sub,
      name:
        pick("name") ||
        pick("preferred_username") ||
        pick("username") ||
        "Koring 用户",
      email: pick("email"),
      picture: pick("picture"),
    },
  };
}

/** 撤销 token（登出时调用）；失败返回 false，不抛出异常 */
export async function revokeToken(token: string): Promise<boolean> {
  if (!token) return false;
  const form = new URLSearchParams({
    token,
    token_type_hint: "access_token",
  });
  if (OAUTH_CLIENT_ID) form.set("client_id", OAUTH_CLIENT_ID);
  if (OAUTH_CLIENT_SECRET) form.set("client_secret", OAUTH_CLIENT_SECRET);

  const result = await accountRequest("/api/v1/oauth/revoke", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
  });
  if (!result) return false;
  if (result.status < 200 || result.status >= 300) return false;
  if (isRecord(result.data) && typeof result.data.error === "string") {
    return false;
  }
  return true;
}

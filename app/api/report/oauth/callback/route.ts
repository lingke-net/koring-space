import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  OAUTH_CLIENT_ID,
  OAUTH_CLIENT_SECRET,
  REPORT_OAUTH_SCOPE,
  SESSION_COOKIE,
  SESSION_COOKIE_OPTIONS,
  SESSION_SECRET,
  STATE_COOKIE,
  STATE_COOKIE_OPTIONS,
  encodeReportSession,
  exchangeCode,
  fetchUserinfo,
  getOAuthStateCookie,
  sanitizeReportNext,
  spaceOrigin,
  type ReportSession,
} from "@/lib/report-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Account 可能回传的 OAuth error code（白名单，其余统一记为 oauth_error） */
const PROVIDER_ERROR_CODES = new Set([
  "access_denied",
  "invalid_request",
  "unauthorized_client",
  "unsupported_response_type",
  "invalid_scope",
  "server_error",
  "temporarily_unavailable",
  "invalid_client",
]);

function safeEqualString(a: string, b: string): boolean {
  const left = Buffer.from(a, "utf8");
  const right = Buffer.from(b, "utf8");
  if (left.length !== right.length) return false;
  try {
    return timingSafeEqual(left, right);
  } catch {
    return false;
  }
}

/**
 * GET /api/report/oauth/callback?code=...&state=...
 *
 * 校验 state Cookie 与 state 参数，换取 token、读取 userinfo，
 * 把会话写入签名 httpOnly Cookie，然后回到 `next`。
 * 任何失败都清除 state Cookie，并带 `auth_error=<code>` 回到安全页面。
 */
export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const state = requestUrl.searchParams.get("state");
  const providerError = requestUrl.searchParams.get("error");
  const origin = spaceOrigin(request);

  const stateCookie = await getOAuthStateCookie();
  const next = sanitizeReportNext(stateCookie?.next);

  const clearStateCookie = (response: NextResponse) => {
    response.cookies.set(STATE_COOKIE, "", {
      ...STATE_COOKIE_OPTIONS,
      maxAge: 0,
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  };

  const fail = (authError: string) => {
    const target = new URL(next, origin);
    target.searchParams.set("auth_error", authError);
    return clearStateCookie(NextResponse.redirect(target, 302));
  };

  // 1) Account 明确返回错误（例如用户拒绝授权）
  if (providerError) {
    return fail(
      PROVIDER_ERROR_CODES.has(providerError) ? providerError : "oauth_error",
    );
  }

  // 2) state Cookie 必须存在、签名有效且未过期
  if (!stateCookie) return fail("invalid_state");

  // 3) state 参数必须与 Cookie 中保存的一致
  if (!state || !safeEqualString(state, stateCookie.state)) {
    return fail("state_mismatch");
  }

  // 4) 必须带授权码
  if (!code) return fail("missing_code");

  // 5) 服务端配置必须齐全（issuer / client / 签名密钥）
  if (
    !OAUTH_CLIENT_ID ||
    !OAUTH_CLIENT_SECRET ||
    !SESSION_SECRET ||
    !stateCookie.verifier
  ) {
    return fail("config");
  }

  // 6) 用授权码 + PKCE verifier 换 token；redirect_uri 必须与 start 一致
  const redirectUri = `${origin}/api/report/oauth/callback`;
  const tokenResult = await exchangeCode({
    code,
    verifier: stateCookie.verifier,
    redirectUri,
  });
  if (!tokenResult.ok) return fail("exchange_failed");

  // 7) 读取 userinfo；失败按授权失败处理
  const userinfoResult = await fetchUserinfo(tokenResult.data.access_token);
  if (!userinfoResult.ok) return fail("userinfo_failed");

  const session: ReportSession = {
    accessToken: tokenResult.data.access_token,
    refreshToken: tokenResult.data.refresh_token,
    expiresAt: Date.now() + tokenResult.data.expires_in * 1000,
    user: userinfoResult.data,
    scope: tokenResult.data.scope || REPORT_OAUTH_SCOPE,
  };

  const encodedSession = encodeReportSession(session);
  if (!encodedSession) return fail("config");

  // 8) 成功：写会话 Cookie、清 state Cookie、回到 next（不带 auth_error）
  const target = new URL(next, origin);
  const response = clearStateCookie(NextResponse.redirect(target, 302));
  response.cookies.set(SESSION_COOKIE, encodedSession, SESSION_COOKIE_OPTIONS);
  return response;
}

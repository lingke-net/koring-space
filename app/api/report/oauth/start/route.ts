import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import {
  OAUTH_CLIENT_ID,
  OAUTH_CLIENT_SECRET,
  SESSION_SECRET,
  STATE_COOKIE,
  STATE_COOKIE_OPTIONS,
  buildAuthorizeUrl,
  createPkcePair,
  encodeOAuthState,
  sanitizeReportNext,
  spaceOrigin,
} from "@/lib/report-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/report/oauth/start?next=/report/...
 *
 * 生成 state + PKCE，写入短期的签名 state Cookie，然后 302 到
 * Koring Account 的授权页。next 仅允许站内 /report 路径。
 */
export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const next = sanitizeReportNext(requestUrl.searchParams.get("next"));
  const origin = spaceOrigin(request);

  const configured = Boolean(
    OAUTH_CLIENT_ID && OAUTH_CLIENT_SECRET && SESSION_SECRET,
  );
  if (!configured) {
    // 配置缺失时不让用户看到裸 500：带上 auth_error=config 回到安全页面，
    // 由页面显示中文提示（避免泄露任何配置细节）。
    const fallback = new URL(next, origin);
    fallback.searchParams.set("auth_error", "config");
    return NextResponse.redirect(fallback, 302);
  }

  const state = randomBytes(24).toString("base64url");
  const pkce = createPkcePair();
  const encodedState = encodeOAuthState({
    state,
    verifier: pkce.verifier,
    next,
  });

  if (!encodedState) {
    const fallback = new URL(next, origin);
    fallback.searchParams.set("auth_error", "config");
    return NextResponse.redirect(fallback, 302);
  }

  const redirectUri = `${origin}/api/report/oauth/callback`;
  const authorizeUrl = buildAuthorizeUrl({
    redirectUri,
    state,
    challenge: pkce.challenge,
  });

  const response = NextResponse.redirect(authorizeUrl, 302);
  response.cookies.set(STATE_COOKIE, encodedState, STATE_COOKIE_OPTIONS);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

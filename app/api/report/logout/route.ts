import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_COOKIE_OPTIONS,
  getReportSession,
  revokeToken,
} from "@/lib/report-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/report/logout
 *
 * 尝试撤销 Account 侧的 token（失败忽略），然后清除本地会话 Cookie。
 */
export async function POST() {
  const session = await getReportSession();

  if (session?.accessToken) {
    try {
      await revokeToken(session.accessToken);
    } catch {
      // 撤销失败不影响本地登出
    }
  }

  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(SESSION_COOKIE, "", {
    ...SESSION_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return response;
}

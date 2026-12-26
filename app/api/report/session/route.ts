import { NextResponse } from "next/server";
import { getReportSession } from "@/lib/report-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/report/session → 当前 Koring Account 授权状态（不返回 token） */
export async function GET() {
  const session = await getReportSession();
  return NextResponse.json(
    {
      authorized: Boolean(session),
      user: session?.user ?? null,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

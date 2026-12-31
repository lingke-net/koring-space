import config from "@payload-config";
import { NextResponse } from "next/server";
import { getPayload } from "payload";

import { getReportSession } from "@/lib/report-auth";
import {
  findApplication,
  getInviteByToken,
  inviteState,
  testingPhase,
} from "@/lib/testing";
import type { TestingProject } from "@/payload-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(status: number, message: string) {
  return NextResponse.json({ ok: false, message }, { status });
}

/** POST /api/testing/invite/accept { token } —— 必须登录，接受后直接通过并消耗一次邀请次数。 */
export async function POST(request: Request) {
  const session = await getReportSession();
  if (!session) return fail(401, "请先登录 Koring Account");

  let body: { token?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return fail(400, "请求格式不正确");
  }
  const token = typeof body.token === "string" ? body.token : "";
  const invite = token ? await getInviteByToken(token) : null;
  if (!invite) return fail(404, "邀请链接不存在");

  const state = inviteState(invite);
  if (state === "disabled") return fail(410, "该邀请链接已被停用");
  if (state === "expired") return fail(410, "该邀请链接已过期");
  if (state === "used-up") return fail(410, "该邀请链接的可用次数已用完");

  const project =
    invite.project && typeof invite.project === "object"
      ? (invite.project as TestingProject)
      : null;
  if (!project || project._status !== "published") {
    return fail(404, "邀请对应的测试项目不存在或未发布");
  }
  if (testingPhase(project) === "ended") return fail(400, "该测试已结束");

  const existing = await findApplication(project.id, session.user.sub);
  if (existing) {
    return NextResponse.json({
      ok: true,
      alreadyApplied: true,
      status: existing.status,
      slug: project.slug,
      message: "你已经参与该项目，未消耗邀请次数",
    });
  }

  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "testing-applications",
      overrideAccess: true,
      data: {
        project: project.id,
        accountSub: session.user.sub,
        nickname: session.user.name,
        email: session.user.email || undefined,
        formData: {},
        source: "invite",
        status: "approved",
        appliedAt: new Date().toISOString(),
      },
    });
    await payload.update({
      collection: "testing-invites",
      id: invite.id,
      overrideAccess: true,
      data: { usedCount: (invite.usedCount ?? 0) + 1 },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/unique|duplicate|dedupeKey/i.test(message)) {
      return NextResponse.json({
        ok: true,
        alreadyApplied: true,
        slug: project.slug,
        message: "你已经参与该项目，未消耗邀请次数",
      });
    }
    console.error("[testing] 接受邀请失败：", error);
    return fail(500, "接受邀请失败，请稍后再试");
  }

  return NextResponse.json({ ok: true, status: "approved", slug: project.slug });
}

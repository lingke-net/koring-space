import config from "@payload-config";
import { NextResponse } from "next/server";
import { getPayload } from "payload";

import { getReportSession } from "@/lib/report-auth";
import {
  findApplication,
  getTestingProjectBySlug,
  testingPhase,
  validateFormData,
} from "@/lib/testing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(status: number, message: string) {
  return NextResponse.json({ ok: false, message }, { status });
}

/** POST /api/testing/apply { slug, formData } —— 必须登录，报名进入待审核。 */
export async function POST(request: Request) {
  const session = await getReportSession();
  if (!session) return fail(401, "请先登录 Koring Account");

  let body: { slug?: unknown; formData?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return fail(400, "请求格式不正确");
  }
  const slug = typeof body.slug === "string" ? body.slug : "";
  const project = slug ? await getTestingProjectBySlug(slug) : null;
  if (!project) return fail(404, "测试项目不存在");
  if (project.type !== "signup") {
    return fail(400, project.type === "invite" ? "该项目为邀请制" : "该项目为公开测试，无需报名");
  }
  const phase = testingPhase(project);
  if (phase === "upcoming") return fail(400, "报名尚未开始");
  if (phase === "ended") return fail(400, "报名已结束");

  const existing = await findApplication(project.id, session.user.sub);
  if (existing) {
    return NextResponse.json(
      {
        ok: false,
        alreadyApplied: true,
        status: existing.status,
        message: "你已经报名过该项目",
      },
      { status: 409 },
    );
  }

  const validated = validateFormData(project.formFields, body.formData);
  if (!validated.ok) return fail(400, validated.message);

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
        formData: validated.data,
        source: "signup",
        status: "pending",
        appliedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    // dedupeKey 唯一约束兜底并发重复报名
    const message = error instanceof Error ? error.message : "";
    if (/unique|duplicate|dedupeKey/i.test(message)) {
      return NextResponse.json(
        { ok: false, alreadyApplied: true, message: "你已经报名过该项目" },
        { status: 409 },
      );
    }
    console.error("[testing] 创建报名失败：", error);
    return fail(500, "报名提交失败，请稍后再试");
  }

  return NextResponse.json({ ok: true, status: "pending" });
}

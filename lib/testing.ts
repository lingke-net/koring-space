import config from "@payload-config";
import { getPayload } from "payload";

import type {
  TestingApplication,
  TestingInvite,
  TestingProject,
} from "@/payload-types";

export const TESTING_TYPE_LABELS: Record<string, string> = {
  signup: "报名",
  invite: "邀请",
  public: "公开",
};

export const APPLICATION_STATUS_LABELS: Record<string, string> = {
  pending: "待审核",
  approved: "已通过",
  rejected: "已拒绝",
};

export type TestingPhase = "upcoming" | "open" | "ended";

export function testingPhase(
  project: Pick<TestingProject, "startsAt" | "endsAt">,
  now = new Date(),
): TestingPhase {
  if (now < new Date(project.startsAt)) return "upcoming";
  if (now > new Date(project.endsAt)) return "ended";
  return "open";
}

export const PHASE_LABELS: Record<TestingPhase, string> = {
  upcoming: "未开始",
  open: "进行中",
  ended: "已结束",
};

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai",
  }).format(new Date(value));
}

async function payloadClient() {
  if (!process.env.DATABASE_URI) return null;
  return getPayload({ config });
}

export async function getPublishedTestingProjects(): Promise<TestingProject[]> {
  const payload = await payloadClient();
  if (!payload) return [];
  try {
    const result = await payload.find({
      collection: "testing-projects",
      where: { _status: { equals: "published" } },
      sort: "-startsAt",
      limit: 100,
      depth: 1,
      overrideAccess: false,
    });
    return result.docs;
  } catch (error) {
    console.error("[testing] 读取测试项目失败：", error);
    return [];
  }
}

export async function getTestingProjectBySlug(
  slug: string,
): Promise<TestingProject | null> {
  const payload = await payloadClient();
  if (!payload) return null;
  try {
    const result = await payload.find({
      collection: "testing-projects",
      where: {
        and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
      },
      limit: 1,
      depth: 1,
      overrideAccess: false,
    });
    return result.docs[0] ?? null;
  } catch (error) {
    console.error("[testing] 读取测试项目失败：", error);
    return null;
  }
}

/** 服务端专用：凭 token 查邀请（含项目）。token 不下发给无关页面。 */
export async function getInviteByToken(
  token: string,
): Promise<TestingInvite | null> {
  const payload = await payloadClient();
  if (!payload || !token || token.length > 128) return null;
  try {
    const result = await payload.find({
      collection: "testing-invites",
      where: { token: { equals: token } },
      limit: 1,
      depth: 1,
      overrideAccess: true,
    });
    return result.docs[0] ?? null;
  } catch (error) {
    console.error("[testing] 读取邀请失败：", error);
    return null;
  }
}

export function inviteState(
  invite: TestingInvite,
  now = new Date(),
): "valid" | "disabled" | "expired" | "used-up" {
  if (invite.disabled) return "disabled";
  if (invite.expiresAt && now > new Date(invite.expiresAt)) return "expired";
  if ((invite.usedCount ?? 0) >= (invite.maxUses ?? 1)) return "used-up";
  return "valid";
}

export async function getMyApplications(
  accountSub: string,
): Promise<TestingApplication[]> {
  const payload = await payloadClient();
  if (!payload) return [];
  try {
    const result = await payload.find({
      collection: "testing-applications",
      where: { accountSub: { equals: accountSub } },
      sort: "-appliedAt",
      limit: 100,
      depth: 1,
      overrideAccess: true,
    });
    return result.docs;
  } catch (error) {
    console.error("[testing] 读取我的报名失败：", error);
    return [];
  }
}

export async function findApplication(
  projectId: number,
  accountSub: string,
): Promise<TestingApplication | null> {
  const payload = await payloadClient();
  if (!payload) return null;
  const result = await payload.find({
    collection: "testing-applications",
    where: { dedupeKey: { equals: `${projectId}:${accountSub}` } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  return result.docs[0] ?? null;
}

type FormField = NonNullable<TestingProject["formFields"]>[number];

/** 按项目表单定义校验并清洗提交内容，返回错误信息或清洗后的数据。 */
export function validateFormData(
  fields: FormField[] | null | undefined,
  input: unknown,
): { ok: true; data: Record<string, unknown> } | { ok: false; message: string } {
  const source =
    input && typeof input === "object" && !Array.isArray(input)
      ? (input as Record<string, unknown>)
      : {};
  const data: Record<string, unknown> = {};

  for (const field of fields ?? []) {
    const raw = source[field.key];
    const optionValues = (field.options ?? []).map((o) => o.value);

    if (field.fieldType === "checkbox") {
      const values = Array.isArray(raw)
        ? raw.filter((v): v is string => typeof v === "string")
        : [];
      if (values.some((v) => !optionValues.includes(v))) {
        return { ok: false, message: `「${field.label}」包含无效选项` };
      }
      if (field.required && values.length === 0) {
        return { ok: false, message: `请填写「${field.label}」` };
      }
      if (values.length) data[field.key] = values;
      continue;
    }

    const value = typeof raw === "string" ? raw.trim() : raw == null ? "" : String(raw);
    if (!value) {
      if (field.required) return { ok: false, message: `请填写「${field.label}」` };
      continue;
    }
    if (value.length > 2000) {
      return { ok: false, message: `「${field.label}」内容过长` };
    }
    if (
      (field.fieldType === "select" || field.fieldType === "radio") &&
      !optionValues.includes(value)
    ) {
      return { ok: false, message: `「${field.label}」选项无效` };
    }
    if (field.fieldType === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return { ok: false, message: `「${field.label}」不是有效的邮箱地址` };
    }
    if (field.fieldType === "number") {
      const num = Number(value);
      if (!Number.isFinite(num)) {
        return { ok: false, message: `「${field.label}」需要填写数字` };
      }
      data[field.key] = num;
      continue;
    }
    data[field.key] = value;
  }

  return { ok: true, data };
}

/**
 * 种子：示例测试项目（报名类型 + 邀请类型各一）与一条示例邀请链接。
 * 运行：PAYLOAD_USE_DIRECT=true pnpm payload run scripts/seed-testing.ts
 * 幂等：按 slug / 备注判重，已存在则跳过。示例邀请 token 打印在控制台。
 */
import config from "@payload-config";
import { getPayload } from "payload";

const payload = await getPayload({ config });

function lexical(paragraphs: string[]) {
  return {
    root: {
      type: "root",
      format: "" as const,
      indent: 0,
      version: 1,
      direction: "ltr" as const,
      children: paragraphs.map((text) => ({
        type: "paragraph",
        format: "" as const,
        indent: 0,
        version: 1,
        direction: "ltr" as const,
        children: [
          { type: "text", text, format: 0, style: "", mode: "normal", detail: 0, version: 1 },
        ],
      })),
    },
  };
}

async function ensureProject(slug: string, data: Record<string, unknown>) {
  const existing = await payload.find({
    collection: "testing-projects",
    where: { slug: { equals: slug } },
    limit: 1,
    overrideAccess: true,
  });
  if (existing.docs.length > 0) {
    console.log(`[seed] 项目 ${slug} 已存在 id=${existing.docs[0].id}，跳过`);
    return existing.docs[0];
  }
  const doc = await payload.create({
    collection: "testing-projects",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: data as any,
    overrideAccess: true,
  });
  console.log(`[seed] 项目 ${slug} 已创建 id=${doc.id}`);
  return doc;
}

const startsAt = "2026-12-31T00:00:00.000Z";
const endsAt = "2027-01-31T15:59:59.000Z";

await ensureProject("launcher-beta-example", {
  title: "Koring Launcher 新版本测试",
  slug: "launcher-beta-example",
  product: "Koring Launcher",
  type: "signup",
  startsAt,
  endsAt,
  summary: "示例报名项目：填写设备与版本信息，审核通过后参与新版本测试。",
  content: lexical([
    "这是示例测试项目，用于验证报名、审核与「我的报名」流程。正式项目请在后台新建并替换本条。",
    "报名需要登录 Koring Account。提交后进入待审核，审核结果可在「我的报名」查看。",
  ]),
  formFields: [
    {
      key: "platform",
      label: "设备平台",
      fieldType: "select",
      required: true,
      options: [
        { label: "Windows", value: "windows" },
        { label: "macOS", value: "macos" },
        { label: "Linux", value: "linux" },
      ],
    },
    { key: "mcVersion", label: "常用 Minecraft 版本", fieldType: "text", required: true },
    {
      key: "feedback",
      label: "愿意反馈的问题类型",
      fieldType: "checkbox",
      required: false,
      options: [
        { label: "启动与崩溃", value: "crash" },
        { label: "界面与交互", value: "ui" },
        { label: "下载与更新", value: "download" },
      ],
    },
  ],
  _status: "published",
});

const inviteProject = await ensureProject("invite-example", {
  title: "邀请制测试示例",
  slug: "invite-example",
  product: "Koring Launcher",
  type: "invite",
  startsAt,
  endsAt,
  summary: "示例邀请项目：不开放公开报名，凭邀请链接参与。",
  content: lexical([
    "这是示例邀请制项目。收到邀请链接后，打开链接登录并接受邀请即可参与。",
  ]),
  _status: "published",
});

const existingInvite = await payload.find({
  collection: "testing-invites",
  where: { note: { equals: "示例邀请（种子）" } },
  limit: 1,
  overrideAccess: true,
});
if (existingInvite.docs.length > 0) {
  console.log(
    `[seed] 示例邀请已存在，链接路径 /testing/invite/${existingInvite.docs[0].token}`,
  );
} else {
  const invite = await payload.create({
    collection: "testing-invites",
    // token 留空由钩子自动生成
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: {
      project: inviteProject.id,
      maxUses: 10,
      note: "示例邀请（种子）",
    } as any,
    overrideAccess: true,
  });
  console.log(`[seed] 示例邀请已创建，链接路径 /testing/invite/${invite.token}`);
}

/**
 * 种子：把 lib/legal-fallback.ts 的协议文本写入 CMS 作为已发布版本，
 * 并确保网站设置存在一条默认关闭的 header banner。
 * 运行：PAYLOAD_USE_DIRECT=true pnpm payload run scripts/seed-legal.ts
 * 幂等：某类型最新已发布版本的 version 与回退文本一致则跳过；
 * 回退文本更新为新版时，运行本脚本即发布新版，旧版保留在 CMS 历史中。
 */
import config from "@payload-config";
import { getPayload } from "payload";

import { sectionsToLexical } from "@/lib/legal";
import { LEGAL_FALLBACK, type LegalType } from "@/lib/legal-fallback";

const payload = await getPayload({ config });

for (const type of ["terms", "privacy", "beta"] as LegalType[]) {
  const existing = await payload.find({
    collection: "legal-documents",
    where: {
      and: [{ type: { equals: type } }, { _status: { equals: "published" } }],
    },
    sort: "-publishedAt",
    limit: 1,
    overrideAccess: true,
  });
  const fallback = LEGAL_FALLBACK[type];
  if (existing.docs[0]?.version === fallback.version) {
    console.log(`[seed] ${type} 最新已发布版本已是 ${fallback.version}，跳过`);
    continue;
  }
  const doc = await payload.create({
    collection: "legal-documents",
    data: {
      type,
      title: fallback.title,
      version: fallback.version,
      publishedAt: fallback.publishedAt,
      intro: fallback.intro,
      body: sectionsToLexical("", fallback.sections),
      _status: "published",
    },
    overrideAccess: true,
  });
  console.log(`[seed] ${type} 已创建已发布版本 id=${doc.id}`);
}

const settings = await payload.findGlobal({
  slug: "site-settings",
  overrideAccess: true,
});
if (!settings.headerBanner?.cookieId) {
  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      headerBanner: {
        enabled: false,
        content: "",
        backgroundColor: "#1d4ed8",
        textColor: "#ffffff",
        buttonColor: "#ffffff",
        showButton: false,
        buttonText: "查看",
        buttonLink: "",
        dismissible: true,
        countdownEnabled: false,
        cookieId: "default",
      },
    },
    overrideAccess: true,
  });
  console.log("[seed] site-settings 已写入默认关闭的 banner");
} else {
  console.log("[seed] site-settings 已存在，跳过");
}

process.exit(0);

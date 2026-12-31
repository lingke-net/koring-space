/**
 * 种子：把现有 terms/privacy 静态文本写入 CMS 作为首个已发布版本，
 * 并确保网站设置存在一条默认关闭的 header banner。
 * 运行：PAYLOAD_USE_DIRECT=true pnpm payload run scripts/seed-legal.ts
 * 幂等：某类型已有已发布版本则跳过。
 */
import config from "@payload-config";
import { getPayload } from "payload";

import { sectionsToLexical } from "@/lib/legal";
import { LEGAL_FALLBACK, type LegalType } from "@/lib/legal-fallback";

const payload = await getPayload({ config });

for (const type of ["terms", "privacy"] as LegalType[]) {
  const existing = await payload.find({
    collection: "legal-documents",
    where: {
      and: [{ type: { equals: type } }, { _status: { equals: "published" } }],
    },
    limit: 1,
    overrideAccess: true,
  });
  if (existing.docs.length > 0) {
    console.log(`[seed] ${type} 已有已发布版本，跳过`);
    continue;
  }
  const fallback = LEGAL_FALLBACK[type];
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

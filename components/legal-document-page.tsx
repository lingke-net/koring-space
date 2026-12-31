import { RichText } from "@payloadcms/richtext-lexical/react";

import { LegalPage } from "@/components/legal-page";
import { getLatestLegalDocument, type LegalType } from "@/lib/legal";
import { LEGAL_FALLBACK } from "@/lib/legal-fallback";

/**
 * 协议页：默认显示 CMS 最新已发布版本；
 * CMS 无已发布内容时回退静态文本，页面不空白。
 */
export async function LegalDocumentPage({ type }: { type: LegalType }) {
  const doc = await getLatestLegalDocument(type);
  if (!doc) {
    const fallback = LEGAL_FALLBACK[type];
    return (
      <LegalPage
        eyebrow="守则"
        title={fallback.title}
        meta={fallback.meta}
        intro={fallback.intro}
        sections={fallback.sections}
      />
    );
  }

  const published = new Date(doc.publishedAt);
  const meta = [
    `发布日期：${published.getFullYear()}年${published.getMonth() + 1}月${published.getDate()}日`,
    doc.version ? `版本：${doc.version}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <LegalPage
      eyebrow="守则"
      title={doc.title}
      meta={meta}
      intro={doc.intro ?? undefined}
      sections={[]}
    >
      <div className="prose-legal text-[15px] leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-foreground [&_h2:first-child]:mt-0 [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_p:first-child]:mt-0">
        <RichText data={doc.body} />
      </div>
    </LegalPage>
  );
}

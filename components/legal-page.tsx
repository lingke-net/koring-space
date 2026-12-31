import type { ReactNode } from "react";
import { Rise } from "@/components/reveal";
import { Eyebrow } from "@/components/showcase";
import { EditorialImage } from "@/components/editorial-image";

export type LegalSection = { title: string; body: string[] };

/** 守则类页面共用版式：眉题 + 大标题 + 日期 + 编号章节，全站中性风格。 */
export function LegalPage({
  eyebrow,
  title,
  intro,
  meta,
  sections,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  meta?: string;
  sections: LegalSection[];
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <div className="pb-24 pt-14 md:pt-20">
      <div className="max-w-3xl">
        <Rise>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Rise>
        <Rise delay={0.08}>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight">
            {title}
          </h1>
        </Rise>
        {meta && <p className="mt-4 text-sm text-muted-foreground">{meta}</p>}
        {intro && (
          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">{intro}</p>
        )}
      </div>

      {image && (
        <EditorialImage
          src={image.src}
          alt={image.alt}
          className="mt-12 max-w-3xl"
        />
      )}

      <div className="mt-14 max-w-3xl">
        {sections.map((s, i) => (
          <section key={s.title} className="border-t border-border/70 py-8 first:border-t-0 first:pt-0">
            <h2 className="font-display text-xl font-medium tracking-tight">
              <span className="mr-3 text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.title}
            </h2>
            <div className="mt-4 space-y-3">
              {s.body.map((p) => (
                <p key={p.slice(0, 24)} className="text-[15px] leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
        {children}
      </div>
    </div>
  );
}

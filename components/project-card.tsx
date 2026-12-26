import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

/**
 * 全站统一的产品/项目卡片 —— 以首页项目卡片为准：
 * 发丝线网格（gap-px + border 底色）、编号 + 分类元数据、
 * 大字名 + 中文名 + 简述 + 入口，hover 底色浮起。
 * 各页不要再自创一套卡片样式，统一用这里。
 */
export type ProjectCardItem = {
  name: string;
  label?: string;
  category: string;
  desc: string;
  href?: string;
  cta?: string;
  id?: string;
};

function CardInner({ p, index, featured }: { p: ProjectCardItem; index: number; featured: boolean }) {
  return (
    <div className="flex h-full flex-col">
      <div
        className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] ${featured ? "text-neutral-400" : "text-muted-foreground"}`}
      >
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{p.category}</span>
      </div>
      <h3
        className={`mt-14 font-display font-semibold leading-snug tracking-tight ${featured ? "text-3xl" : "text-[1.35rem]"}`}
      >
        {p.name}
      </h3>
      {p.label && (
        <p className={`mt-1.5 text-sm ${featured ? "text-neutral-400" : "text-muted-foreground"}`}>{p.label}</p>
      )}
      <p className={`mt-4 max-w-md text-sm leading-relaxed ${featured ? "text-neutral-300" : "text-muted-foreground"}`}>
        {p.desc}
      </p>
      <div className="mt-auto pt-10">
        {p.cta ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium">
            {p.cta}
            <ArrowUpRight className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        ) : (
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.14em] ${featured ? "text-neutral-500" : "text-muted-foreground/70"}`}
          >
            Koring Team
          </span>
        )}
      </div>
    </div>
  );
}

export function ProjectCardGrid({
  items,
  featuredFirst = false,
  startIndex = 0,
  className = "",
}: {
  items: ProjectCardItem[];
  featuredFirst?: boolean;
  startIndex?: number;
  className?: string;
}) {
  return (
    <div
      className={`grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {items.map((p, i) => {
        const featured = featuredFirst && i === 0;
        const cardClass = featured
          ? "group block h-full scroll-mt-24 bg-neutral-950 p-8 text-neutral-50 transition-colors duration-500 hover:bg-neutral-900"
          : "group block h-full scroll-mt-24 bg-card p-8 transition-colors duration-500 hover:bg-muted/60";
        const span = featured
          ? "sm:col-span-2 lg:col-span-2"
          : featuredFirst && i === items.length - 1
            ? "sm:col-span-2 lg:col-span-3"
            : undefined;
        const inner = <CardInner p={p} index={startIndex + i} featured={featured} />;
        return (
          <Reveal key={p.name} delay={Math.min(i * 0.08, 0.4)} className={span}>
            {p.href?.startsWith("/") ? (
              <Link id={p.id} href={p.href} className={cardClass}>
                {inner}
              </Link>
            ) : p.href ? (
              <a id={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {inner}
              </a>
            ) : (
              <div id={p.id} className={cardClass}>
                {inner}
              </div>
            )}
          </Reveal>
        );
      })}
    </div>
  );
}

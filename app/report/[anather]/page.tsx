import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Bug, Lightbulb, ScrollText, Search } from "lucide-react";
import {
  REPORT_KIND_LABELS,
  getReportNamespace,
} from "@/lib/report-forms";

/** 页面会读取会话 Cookie，必须动态渲染 */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ anather: string }>;
}): Promise<Metadata> {
  const { anather } = await params;
  const namespace = getReportNamespace(anather);
  if (!namespace) {
    return { title: "报告与反馈 · Koring Team" };
  }
  return {
    title: `${namespace.title} · 报告与反馈 · Koring Team`,
    description: namespace.description,
  };
}

export default async function ReportNamespacePage({
  params,
}: {
  params: Promise<{ anather: string }>;
}) {
  const { anather } = await params;
  const namespace = getReportNamespace(anather);
  if (!namespace) notFound();

  const formIcons = [Bug, Lightbulb, ScrollText];

  return (
    <div className="pb-24 pt-8 md:pt-10">
      <Link
        href="/report"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Support 支持
      </Link>

      {/* support.apple.com 分类页编排：居中标题 + 双列内容块 + 搜索更多 + 仍需帮助 */}
      <header className="mx-auto mt-10 max-w-2xl text-center md:mt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          Support
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.12] tracking-tight">
          {namespace.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          {namespace.description}
        </p>
      </header>

      <div className="mx-auto mt-14 grid max-w-4xl gap-x-12 gap-y-12 md:grid-cols-2">
        {namespace.forms.map((form, index) => {
          const Icon = formIcons[index % formIcons.length];
          return (
            <article key={form.id}>
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-[1.4rem] font-semibold leading-snug tracking-tight">
                {form.title}
              </h2>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                {form.description}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {REPORT_KIND_LABELS[form.kind]} · {form.fields.length} 个字段
              </p>
              <Link
                href={`/report/${namespace.slug}/${form.id}`}
                className="group mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline"
              >
                开始填写
                <ArrowUpRight className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>

      <section className="mx-auto mt-20 max-w-4xl border-t border-border/70 pt-12 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary text-foreground">
          <Search className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight">
          搜索更多主题
        </h2>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          还没找到答案？回到支持首页，写下问题，我们会循着它找来路。
        </p>
        <Link
          href="/report"
          className="mt-5 inline-flex h-11 items-center rounded-full border border-border px-6 text-[15px] font-medium transition-colors hover:bg-muted/60"
        >
          回到 Support
        </Link>
      </section>
    </div>
  );
}

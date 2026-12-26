import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BadgeCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/showcase";
import { SignOutButton } from "@/components/report/sign-out-button";
import { getReportSession } from "@/lib/report-auth";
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

  const session = await getReportSession();
  const authorizeHref = `/api/report/oauth/start?next=${encodeURIComponent(
    `/report/${namespace.slug}`,
  )}`;
  const initial = session
    ? (Array.from(session.user.name.trim())[0] ?? "K").toUpperCase()
    : "K";

  return (
    <div className="pb-24 pt-10 md:pt-14">
      <Link
        href="/report"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        全部报告与反馈
      </Link>

      <header className="mt-6 max-w-2xl">
        <Eyebrow>Report &amp; Feedback</Eyebrow>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight">
          {namespace.title}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          {namespace.description}
        </p>
      </header>

      {/* 与全站项目卡一致：发丝线网格、编号 + 元数据 */}
      <div className="mt-9 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 md:grid-cols-2">
        {namespace.forms.map((form, index) => (
          <Link
            key={form.id}
            href={`/report/${namespace.slug}/${form.id}`}
            className="group flex h-full flex-col bg-card p-8 transition-colors duration-500 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>
                {REPORT_KIND_LABELS[form.kind]} · {form.fields.length} 个字段
              </span>
            </div>
            <h2 className="mt-10 font-display text-[1.35rem] font-semibold leading-snug tracking-tight">
              {form.title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {form.description}
            </p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-10 text-sm font-medium">
              填写
              <ArrowUpRight
                className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>

      <section
        aria-label="Koring Account 授权状态"
        className="mt-5 rounded-xl border border-border/70 bg-card p-6 md:p-7"
      >
        {session ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-base font-semibold text-foreground"
              >
                {initial}
              </span>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-sm font-medium">
                  <BadgeCheck
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  已授权 Koring Account
                </p>
                <p className="mt-0.5 truncate text-sm text-muted-foreground">
                  {session.user.name}
                  {session.user.email ? ` · ${session.user.email}` : ""}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Button
                asChild
                variant="outline"
                className="h-9 rounded-full px-4 text-sm"
              >
                <a href={authorizeHref}>切换账号</a>
              </Button>
              <SignOutButton />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                <Lock className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-semibold">
                  先授权，再填写
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  报告将关联你的 Koring Account 身份。
                </p>
              </div>
            </div>
            <Button
              asChild
              className="h-11 shrink-0 rounded-full px-6 text-sm font-semibold"
            >
              <a href={authorizeHref}>使用 Koring Account 授权</a>
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Lock,
  MessagesSquare,
  ScrollText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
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

const NAMESPACE_ICONS: Record<string, typeof MessagesSquare> = {
  feedback: MessagesSquare,
  log: ScrollText,
};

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
  const Icon = NAMESPACE_ICONS[namespace.slug] ?? MessagesSquare;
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
        <div className="mt-4 flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-blue-600 dark:text-blue-400">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight">
            {namespace.title}
          </h1>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          {namespace.description}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          共 {namespace.forms.length} 个表单，请选择最符合你情况的表单填写。
        </p>
      </header>

      <div className="mt-9 grid gap-4 md:grid-cols-2 md:gap-5">
        {namespace.forms.map((form) => (
          <Link
            key={form.id}
            href={`/report/${namespace.slug}/${form.id}`}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <div className="flex items-center justify-between gap-3">
              <Badge variant="secondary" className="rounded-full px-2.5">
                {REPORT_KIND_LABELS[form.kind]}
              </Badge>
              <span className="font-mono text-[11px] text-muted-foreground">
                {form.fields.length} 个字段
              </span>
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold tracking-tight">
              {form.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {form.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400">
              填写表单
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>

      <section
        aria-label="Koring Account 授权状态"
        className="mt-10 rounded-2xl border border-border bg-card p-5 md:p-6"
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
                    className="size-4 shrink-0 text-blue-600 dark:text-blue-400"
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
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-blue-600 dark:text-blue-400">
                <Lock className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-semibold">
                  填写前需要 Koring Account 授权
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  授权后，你的提交会与 Koring Account
                  身份关联，方便我们跟进处理。
                </p>
              </div>
            </div>
            <Button
              asChild
              className="h-10 shrink-0 rounded-xl px-4 text-sm font-semibold"
            >
              <a href={authorizeHref}>使用 Koring Account 授权</a>
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

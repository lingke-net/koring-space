import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/showcase";
import { Rise } from "@/components/reveal";
import { reportAuthErrorMessage } from "@/components/report/auth-error-message";
import {
  REPORT_KIND_LABELS,
  REPORT_NAMESPACES,
} from "@/lib/report-forms";

export const metadata: Metadata = {
  title: "报告与反馈 · Koring Team",
  description: "问题、建议与日志——提交给 Koring Team。",
};

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const authErrorMessage = reportAuthErrorMessage(
    typeof params?.auth_error === "string" ? params.auth_error : null,
  );
  const namespaces = Object.values(REPORT_NAMESPACES);

  return (
    <div className="pb-24 pt-10 md:pt-14">
      {authErrorMessage ? (
        <div
          role="alert"
          className="mb-8 flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <AlertCircle
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{authErrorMessage}</p>
        </div>
      ) : null}

      <div className="max-w-2xl">
        <Rise>
          <Eyebrow>Report &amp; Feedback</Eyebrow>
        </Rise>
        <Rise delay={0.05}>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.12] tracking-tight">
            报告与反馈
          </h1>
        </Rise>
        <Rise delay={0.1}>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            问题、建议，或一份日志——选一张表单，写下来。提交前需以 Koring
            Account 授权，报告将关联你的身份。
          </p>
        </Rise>
      </div>

      {/* 与全站项目卡一致：发丝线网格、编号 + 元数据 */}
      <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 md:grid-cols-2">
        {namespaces.map((namespace, index) => (
          <Rise
            key={namespace.slug}
            delay={0.12 + index * 0.08}
            className="h-full bg-card"
          >
            <Link
              href={`/report/${namespace.slug}`}
              className="group flex h-full flex-col bg-card p-8 transition-colors duration-500 hover:bg-muted/60"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{namespace.forms.length} 张表单</span>
              </div>

              <h2 className="mt-10 font-display text-2xl font-semibold tracking-tight">
                {namespace.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                {namespace.description}
              </p>

              <ul className="mt-6 divide-y divide-border/70 border-t border-border/70">
                {namespace.forms.map((form) => (
                  <li
                    key={form.id}
                    className="flex items-center justify-between gap-4 py-2.5 text-sm"
                  >
                    <span className="font-medium">{form.title}</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {REPORT_KIND_LABELS[form.kind]}
                    </span>
                  </li>
                ))}
              </ul>

              <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium">
                查看表单
                <ArrowUpRight
                  className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Rise>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-4 rounded-xl border border-border/70 bg-card p-6 sm:flex-row sm:items-center sm:justify-between md:p-7">
        <div>
          <p className="font-display text-base font-semibold">
            以 Koring Account 提交
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            报告关联你的账户身份；密码不会经过本站。
          </p>
        </div>
        <Link
          href="https://account.koring.space"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm transition-colors duration-300 hover:border-foreground/30"
        >
          前往 Koring Account
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

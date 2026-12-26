import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  MessagesSquare,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Eyebrow } from "@/components/showcase";
import { Rise } from "@/components/reveal";
import { reportAuthErrorMessage } from "@/components/report/auth-error-message";
import {
  REPORT_KIND_LABELS,
  REPORT_NAMESPACES,
} from "@/lib/report-forms";

export const metadata: Metadata = {
  title: "报告与反馈 · Koring Team",
  description:
    "向 Koring Team 提交问题反馈、功能建议，或上传 Koring Launcher 的日志与崩溃报告。",
};

const NAMESPACE_ICONS: Record<string, typeof MessagesSquare> = {
  feedback: MessagesSquare,
  log: ScrollText,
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
            遇到问题、有新的想法，或者需要上传日志？选择下方合适的表单，填写后我们会尽快查看。提交前需要使用
            Koring Account
            授权，以便我们跟进你的反馈，并在需要时与你联系。
          </p>
        </Rise>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
        {namespaces.map((namespace, index) => {
          const Icon = NAMESPACE_ICONS[namespace.slug] ?? MessagesSquare;
          return (
            <Rise
              key={namespace.slug}
              delay={0.12 + index * 0.08}
              className="h-full"
            >
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/20 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-blue-600 dark:text-blue-400">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <Badge variant="secondary" className="rounded-full px-2.5">
                    {namespace.forms.length} 个表单
                  </Badge>
                </div>

                <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight">
                  {namespace.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {namespace.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {namespace.forms.map((form) => (
                    <li
                      key={form.id}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                      />
                      <span className="font-medium">{form.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {REPORT_KIND_LABELS[form.kind]}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex-1" />
                <Link
                  href={`/report/${namespace.slug}`}
                  className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                >
                  查看表单
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            </Rise>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-blue-600 dark:text-blue-400">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-base font-semibold">
              由 Koring Account 验证身份
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              报告会关联你的 Koring Account
              身份，方便我们跟进处理；我们不会获取或保存你的密码。
            </p>
          </div>
        </div>
        <Link
          href="https://account.koring.space"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
        >
          前往 Koring Account
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

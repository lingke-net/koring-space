import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { ReportFormView } from "@/components/report/report-form-view";
import { getReportSession } from "@/lib/report-auth";
import {
  REPORT_KIND_LABELS,
  getReportForm,
  getReportNamespace,
} from "@/lib/report-forms";

/** 页面会读取会话 Cookie，必须动态渲染 */
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ anather: string; formId: string }>;
}): Promise<Metadata> {
  const { anather, formId } = await params;
  const form = getReportForm(anather, formId);
  if (!form) {
    return { title: "报告与反馈 · Koring Team" };
  }
  return {
    title: `${form.title} · 报告与反馈 · Koring Team`,
    description: form.description,
  };
}

export default async function ReportFormPage({
  params,
  searchParams,
}: {
  params: Promise<{ anather: string; formId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ anather, formId }, query] = await Promise.all([
    params,
    searchParams,
  ]);

  const form = getReportForm(anather, formId);
  if (!form) notFound();
  const namespace = getReportNamespace(anather);
  if (!namespace) notFound();

  const session = await getReportSession();
  const next = `/report/${anather}/${formId}`;
  const authorizeHref = `/api/report/oauth/start?next=${encodeURIComponent(next)}`;
  const authError =
    typeof query?.auth_error === "string" ? query.auth_error : null;

  return (
    <div className="mx-auto max-w-3xl pb-24 pt-8 md:pt-10">
      <nav
        aria-label="面包屑"
        className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
      >
        <Link
          href="/report"
          className="transition-colors hover:text-foreground"
        >
          报告与反馈
        </Link>
        <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
        <Link
          href={`/report/${namespace.slug}`}
          className="transition-colors hover:text-foreground"
        >
          {namespace.title}
        </Link>
        <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
        <span aria-current="page" className="text-foreground">
          {form.title}
        </span>
      </nav>

      <header className="mt-10 text-center md:mt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {REPORT_KIND_LABELS[form.kind]} · {form.fields.length} 个字段
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.15] tracking-tight">
          {form.title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          {form.description}
        </p>
      </header>

      <div className="mt-12">
        <ReportFormView
          key={form.id}
          form={form}
          namespace={anather}
          user={session?.user ?? null}
          authorizeHref={authorizeHref}
          authError={authError}
        />
      </div>

      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
        请勿在描述或日志中留下密码、令牌等敏感信息。
      </p>
    </div>
  );
}

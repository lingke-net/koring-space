import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Bug,
  FileText,
  Lightbulb,
  ScrollText,
  UserRound,
} from "lucide-react";
import { Rise } from "@/components/reveal";
import { reportAuthErrorMessage } from "@/components/report/auth-error-message";
import {
  SupportSearch,
  type SupportTopic,
} from "@/components/report/support-search";

export const metadata: Metadata = {
  title: "Support 支持 · Koring Team",
  description: "问题、建议与日志——提交给 Koring Team。",
};

const TOPICS: SupportTopic[] = [
  { title: "问题反馈", description: "Bug、启动失败、体验不顺", href: "/report/feedback/bug", keywords: "bug 错误 故障 闪退 卡住 无法启动" },
  { title: "功能建议", description: "缺了什么，哪里不顺", href: "/report/feedback/feature", keywords: "建议 功能 需求 改进" },
  { title: "启动器日志上传", description: "上传 Launcher 日志，附上当时发生了什么", href: "/report/log/launcher-log", keywords: "日志 log 启动失败 launcher" },
  { title: "崩溃报告", description: "崩溃之后，把日志留给我们", href: "/report/log/crash", keywords: "崩溃 crash 日志 log" },
  { title: "Koring Account", description: "账户、登录与授权", href: "https://account.koring.space", keywords: "账户 账号 登录 注册 密码 account" },
  { title: "下载 Launcher", description: "获取最新版本", href: "/download", keywords: "下载 安装 更新 版本 download" },
];

const CATEGORIES = [
  { icon: Bug, title: "问题与建议", description: "Bug、启动失败、体验不顺——写下发生了什么。", href: "/report/feedback", meta: "2 张表单", external: false },
  { icon: ScrollText, title: "日志上传", description: "启动失败或崩溃时，日志比描述更接近真相。", href: "/report/log", meta: "2 张表单", external: false },
  { icon: UserRound, title: "账户", description: "报告关联你的 Koring Account 身份；密码不会经过本站。", href: "https://account.koring.space", meta: "Account", external: true },
];

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const authErrorMessage = reportAuthErrorMessage(
    typeof params?.auth_error === "string" ? params.auth_error : null,
  );

  return (
    <div className="pb-24">
      {authErrorMessage ? (
        <div role="alert" className="mt-8 flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">{authErrorMessage}</p>
        </div>
      ) : null}

      <section className="pb-14 pt-16 text-center md:pt-20">
        <Rise>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.12] tracking-tight">
            需要帮助？从这里开始。
          </h1>
        </Rise>
        <Rise delay={0.08}>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            问题、建议，或一份日志。提交前需以 Koring Account 授权，报告将关联你的身份。
          </p>
        </Rise>
        <Rise delay={0.16} className="mt-8">
          <SupportSearch topics={TOPICS} />
        </Rise>
      </section>

      <section aria-label="支持分类">
        <div className="grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 md:grid-cols-3">
          {CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            const card = (
              <>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{category.meta}</span>
                </div>
                <Icon className="mt-10 size-6" aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">{category.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium">
                  {category.external ? "前往 Account" : "查看表单"}
                  <ArrowUpRight className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </>
            );
            const className = "group flex h-full flex-col bg-card p-8 transition-colors duration-500 hover:bg-muted/60";
            return (
              <Rise key={category.title} delay={0.12 + index * 0.08} className="h-full bg-card">
                {category.external ? (
                  <a href={category.href} target="_blank" rel="noopener noreferrer" className={className}>{card}</a>
                ) : (
                  <Link href={category.href} className={className}>{card}</Link>
                )}
              </Rise>
            );
          })}
        </div>
      </section>

      <section aria-label="热门主题" className="mt-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-semibold tracking-tight">热门主题</h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Topics</span>
        </div>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 sm:grid-cols-2">
          {TOPICS.map((topic) => {
            const external = topic.href.startsWith("http");
            const row = (
              <>
                <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{topic.title}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">{topic.description}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </>
            );
            const className = "group flex h-full items-center gap-3 bg-card px-5 py-4 transition-colors duration-500 hover:bg-muted/60";
            return (
              <li key={topic.title} className="bg-card">
                {external ? (
                  <a href={topic.href} target="_blank" rel="noopener noreferrer" className={className}>{row}</a>
                ) : (
                  <Link href={topic.href} className={className}>{row}</Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-5 flex flex-col gap-4 rounded-xl border border-border/70 bg-card p-6 sm:flex-row sm:items-center sm:justify-between md:p-7">
        <div className="flex items-start gap-3">
          <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-display text-base font-semibold">还没找到答案？</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">写下问题与复现步骤，我们会循着它找来路。</p>
          </div>
        </div>
        <Link href="/report/feedback/bug" className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm transition-colors duration-300 hover:border-foreground/30">
          提交问题反馈
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}

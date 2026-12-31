import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getLatestLegalDocument, type LegalType } from "@/lib/legal";
import { LEGAL_FALLBACK } from "@/lib/legal-fallback";

export const metadata: Metadata = {
  title: "全部协议 — Koring Team",
  description:
    "Koring Team 的全部协议：产品用户协议、隐私条款与 Beta 测试协议，含当前版本与发布日期。",
};

export const revalidate = 60;

const AGREEMENTS: {
  type: LegalType;
  href: string;
  description: string;
}[] = [
  {
    type: "terms",
    href: "/terms",
    description: "使用 Koring Launcher、Account 与本站服务的条款。",
  },
  {
    type: "privacy",
    href: "/privacy",
    description: "个人信息如何收集、使用与保护。",
  },
  {
    type: "beta",
    href: "/beta-agreement",
    description: "参与 Beta 版本与 Testing 测试项目的规则。",
  },
];

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

/** 协议总览：全部协议一处展示，版本与日期读 CMS 最新已发布版。 */
export default async function AgreementsPage() {
  const items = await Promise.all(
    AGREEMENTS.map(async (item) => {
      const doc = await getLatestLegalDocument(item.type);
      const fallback = LEGAL_FALLBACK[item.type];
      return {
        ...item,
        title: doc?.title ?? fallback.title,
        version: doc?.version ?? fallback.version,
        publishedAt: doc?.publishedAt ?? fallback.publishedAt,
      };
    }),
  );

  return (
    <div className="pb-28 pt-14 md:pb-36 md:pt-20">
      <style>{`
        @keyframes agreements-rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .agreements-rise {
          opacity: 0;
          animation: agreements-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .agreements-rise { opacity: 1; animation: none; }
        }
      `}</style>

      <div className="max-w-3xl">
        <p className="agreements-rise text-sm font-medium text-blue-600 dark:text-blue-400">
          守则
        </p>
        <h1
          className="agreements-rise mt-5 font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.12]"
          style={{ animationDelay: "80ms" }}
        >
          全部协议
        </h1>
        <p
          className="agreements-rise mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground"
          style={{ animationDelay: "160ms" }}
        >
          我们与您之间的约定，全部写在这里。每份协议标注当前版本与发布日期，修订时注明日期，重大变更显著提示。
        </p>
      </div>

      <div className="mt-14 max-w-4xl">
        {items.map((item, i) => (
          <Link
            key={item.type}
            href={item.href}
            className="agreements-rise group flex items-start gap-5 border-t border-border/70 py-8 transition-colors last:border-b hover:bg-[#f5f5f7] dark:hover:bg-[#1d1d1f] sm:items-center sm:gap-8 sm:px-4"
            style={{ animationDelay: `${240 + i * 90}ms` }}
          >
            <span className="pt-1 text-sm tabular-nums text-muted-foreground sm:pt-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-xl font-medium sm:text-2xl">
                {item.title}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </span>
              <span className="mt-3 block text-xs text-muted-foreground">
                版本 {item.version} · 发布于 {formatDate(item.publishedAt)}
              </span>
            </span>
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 sm:mt-0" />
          </Link>
        ))}
      </div>

      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        对协议有疑问，请通过{" "}
        <a
          href="mailto:support-koring-app@lenjing.email"
          className="text-blue-600 hover:underline dark:text-blue-400"
        >
          support-koring-app@lenjing.email
        </a>{" "}
        联系我们。
      </p>
    </div>
  );
}

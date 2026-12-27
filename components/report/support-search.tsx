"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";

export type SupportTopic = {
  title: string;
  description: string;
  href: string;
  keywords: string;
};

/** 支持中心搜索：按关键词过滤主题，点选直达对应表单或页面 */
export function SupportSearch({ topics }: { topics: SupportTopic[] }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return topics
      .filter((topic) =>
        `${topic.title} ${topic.description} ${topic.keywords}`
          .toLowerCase()
          .includes(needle),
      )
      .slice(0, 6);
  }, [query, topics]);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <Search
        className="pointer-events-none absolute left-5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜索问题、日志或账户"
        aria-label="搜索支持主题"
        className="h-12 w-full rounded-full border border-border bg-card pl-12 pr-5 text-[15px] outline-none transition placeholder:text-muted-foreground focus:border-foreground/30 focus:ring-3 focus:ring-ring/30"
      />
      {query.trim() ? (
        <div className="absolute inset-x-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl border border-border/70 bg-card text-left shadow-xl shadow-black/5">
          {results.length ? (
            <ul className="divide-y divide-border/70">
              {results.map((topic) => (
                <li key={topic.href + topic.title}>
                  <Link
                    href={topic.href}
                    className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-muted/60"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {topic.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">
                        {topic.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-4 text-sm text-muted-foreground">
              没有找到相关主题。换个说法，或从下方分类开始。
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

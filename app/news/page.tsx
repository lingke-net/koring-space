import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { EditorialImage } from "@/components/editorial-image";
import { getPublishedNews, NEWS_CATEGORY_LABELS } from "@/lib/news";

// 新闻来自 Payload CMS（Supabase Postgres）；未配置数据库时显示空状态
export const revalidate = 60;

export default async function NewsPage() {
  const newsList = await getPublishedNews();

  const rowClass =
    "group flex items-start gap-4 md:gap-8 border-t border-border py-5 md:py-6 transition-colors";

  return (
    <div className="pb-8">
      {/* Hero */}
      <section className="pt-14 md:pt-24 pb-12">
        <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
          新闻动态 · News
        </p>
        <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight">
          新闻动态
        </h1>
        <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
          Koring Team 的最新消息、产品更新与活动公告。
        </p>
        <EditorialImage
          src="/images/news-hero.webp"
          alt="抽象方块向外扩散信号波纹的编辑插画"
          priority
          className="mx-auto mt-14 max-w-5xl"
        />
      </section>

      {/* 列表 */}
      <section className="border-t border-border py-10">
        {newsList.length > 0 ? (
          <ul>
            {newsList.map((item, i) => (
              <li
                key={item.id}
                className="last:border-b last:border-border border-t border-border"
              >
                <Link href={`/news/${item.slug}`} className={rowClass}>
                  <span className="w-6 shrink-0 pt-1.5 font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="text-lg font-medium tracking-tight">
                      {item.title}
                    </span>
                    {item.excerpt ? (
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                    ) : null}
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      {NEWS_CATEGORY_LABELS[item.category] ?? item.category}
                    </p>
                  </div>
                  <span className="hidden shrink-0 pt-1.5 font-mono text-xs text-muted-foreground sm:block">
                    {new Date(item.publishedDate).toLocaleDateString("zh-CN")}
                  </span>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground py-8">目前还没有新闻内容。</p>
        )}
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getPublishedNews, NEWS_CATEGORY_LABELS } from "@/lib/news";
import type { News } from "@/payload-types";

// 新闻来自 Payload CMS（Supabase Postgres）；未配置数据库时显示空状态
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Newsroom - Koring Team",
  description: "Koring Team 的最新消息、产品更新与活动公告。",
};

function categoryLabel(item: News) {
  return NEWS_CATEGORY_LABELS[item.category] ?? item.category;
}

function dateLabel(item: News) {
  return new Date(item.publishedDate).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function Cover({
  item,
  className,
  priority = false,
}: {
  item: News;
  className: string;
  priority?: boolean;
}) {
  const cover =
    item.cover && typeof item.cover === "object" ? item.cover : null;
  if (cover?.url) {
    return (
      <Image
        src={cover.url}
        alt={cover.alt || item.title}
        width={cover.width ?? 1600}
        height={cover.height ?? 900}
        priority={priority}
        className={`${className} object-cover`}
      />
    );
  }
  return (
    <div
      className={`${className} flex items-center justify-center bg-muted`}
      aria-hidden
    >
      <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
        {categoryLabel(item)}
      </span>
    </div>
  );
}

function Meta({ item }: { item: News }) {
  return (
    <p className="font-mono text-xs text-muted-foreground">
      <span className="tracking-[0.15em] uppercase">
        {categoryLabel(item)}
      </span>
      {" · "}
      {dateLabel(item)}
    </p>
  );
}

export default async function NewsroomPage() {
  const newsList = await getPublishedNews();
  const [headline, ...rest] = newsList;
  const secondary = rest.slice(0, 3);

  return (
    <div className="pb-16">
      {/* 页眉 */}
      <section className="pt-14 md:pt-24 pb-10 md:pb-14">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Newsroom
        </h1>
        <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
          Koring Team 的最新消息、产品更新与活动公告。
        </p>
      </section>

      {newsList.length === 0 ? (
        <section className="border-t border-border py-16">
          <p className="text-muted-foreground">目前还没有新闻内容。</p>
        </section>
      ) : (
        <>
          {/* 头条区：最新一篇满幅大卡 */}
          <section>
            <Link href={`/newsroom/${headline.slug}`} className="group block">
              <Cover
                item={headline}
                priority
                className="aspect-[16/9] w-full rounded-xl border border-border md:aspect-[21/9]"
              />
              <div className="mt-6 max-w-3xl">
                <Meta item={headline} />
                <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight transition-colors group-hover:text-primary">
                  {headline.title}
                </h2>
                {headline.excerpt ? (
                  <p className="mt-3 leading-relaxed text-muted-foreground line-clamp-2">
                    {headline.excerpt}
                  </p>
                ) : null}
              </div>
            </Link>
          </section>

          {/* 次级卡片网格：封面在上，分类/标题/日期在下 */}
          {secondary.length > 0 ? (
            <section className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {secondary.map((item) => (
                <Link
                  key={item.id}
                  href={`/newsroom/${item.slug}`}
                  className="group block"
                >
                  <Cover
                    item={item}
                    className="aspect-[16/9] w-full rounded-xl border border-border"
                  />
                  <div className="mt-4">
                    <Meta item={item} />
                    <h3 className="mt-2 text-xl font-bold tracking-tight leading-snug transition-colors group-hover:text-primary line-clamp-3">
                      {item.title}
                    </h3>
                    {item.excerpt ? (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                    ) : null}
                  </div>
                </Link>
              ))}
            </section>
          ) : null}

          {/* 最新动态列表 */}
          <section className="mt-16 md:mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              最新动态
            </h2>
            <ul className="mt-6">
              {newsList.map((item) => (
                <li
                  key={item.id}
                  className="border-t border-border last:border-b"
                >
                  <Link
                    href={`/newsroom/${item.slug}`}
                    className="group flex items-center gap-5 py-5"
                  >
                    <Cover
                      item={item}
                      className="hidden aspect-[16/9] w-28 shrink-0 rounded-lg border border-border sm:block"
                    />
                    <span className="w-40 shrink-0 font-mono text-xs leading-6 text-muted-foreground">
                      {dateLabel(item)}
                      <span className="ml-3 tracking-[0.15em] uppercase">
                        {categoryLabel(item)}
                      </span>
                    </span>
                    <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}

import { RichText } from "@payloadcms/richtext-lexical/react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getNewsBySlug, NEWS_CATEGORY_LABELS } from "@/lib/news";

export const revalidate = 60;

type Args = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "新闻动态 - Koring Team" };
  return {
    title: `${article.title} - Koring Team`,
    description: article.excerpt ?? undefined,
  };
}

export default async function NewsArticlePage({ params }: Args) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  const cover =
    article.cover && typeof article.cover === "object" ? article.cover : null;
  const author =
    article.author && typeof article.author === "object"
      ? article.author
      : null;

  return (
    <article className="pb-16">
      <section className="pt-14 md:pt-24 pb-10">
        <Link
          href="/news"
          className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-foreground"
        >
          ← 新闻动态 · News
        </Link>
        <h1 className="mt-6 max-w-3xl text-3xl md:text-5xl font-bold tracking-tight leading-tight">
          {article.title}
        </h1>
        <p className="mt-6 font-mono text-xs text-muted-foreground">
          {new Date(article.publishedDate).toLocaleDateString("zh-CN")}
          {" · "}
          {NEWS_CATEGORY_LABELS[article.category] ?? article.category}
          {author?.name ? ` · ${author.name}` : ""}
        </p>
        {cover?.url ? (
          <Image
            src={cover.url}
            alt={cover.alt || article.title}
            width={cover.width ?? 1600}
            height={cover.height ?? 900}
            priority
            className="mt-10 w-full rounded-xl border border-border object-cover"
          />
        ) : null}
      </section>

      <section className="border-t border-border py-10">
        <div className="max-w-3xl leading-relaxed [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-1 [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:mt-4 [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_img]:mt-6 [&_img]:rounded-xl">
          <RichText data={article.content} />
        </div>
      </section>
    </article>
  );
}

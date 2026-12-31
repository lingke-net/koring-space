import config from "@payload-config";
import { getPayload } from "payload";

import type { Comment, News } from "@/payload-types";

export const NEWS_CATEGORY_LABELS: Record<string, string> = {
  product: "产品更新",
  announcement: "公告",
  event: "活动",
  other: "其他",
};

/**
 * 读取已发布新闻。数据库未配置或连不上时返回空数组，
 * 页面显示空状态而不是崩站（生产站接 Supabase 前即此状态）。
 */
export async function getPublishedNews(limit = 50): Promise<News[]> {
  if (!process.env.DATABASE_URI) return [];
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "news",
      where: { _status: { equals: "published" } },
      sort: "-publishedDate",
      limit,
      depth: 1,
      overrideAccess: false,
    });
    return result.docs;
  } catch (error) {
    console.error("[news] 读取新闻失败，返回空列表：", error);
    return [];
  }
}

export async function getNewsBySlug(slug: string): Promise<News | null> {
  if (!process.env.DATABASE_URI) return null;
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "news",
      where: {
        and: [
          { slug: { equals: slug } },
          { _status: { equals: "published" } },
        ],
      },
      limit: 1,
      depth: 1,
      overrideAccess: false,
    });
    return result.docs[0] ?? null;
  } catch (error) {
    console.error("[news] 读取文章失败：", error);
    return null;
  }
}

/** 读取某篇文章已批准的评论（公开接口只读 approved）。 */
export async function getApprovedComments(
  articleId: number,
): Promise<Comment[]> {
  if (!process.env.DATABASE_URI) return [];
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "comments",
      where: {
        and: [
          { article: { equals: articleId } },
          { status: { equals: "approved" } },
        ],
      },
      sort: "createdAt",
      limit: 200,
      depth: 0,
      overrideAccess: false,
    });
    return result.docs;
  } catch (error) {
    console.error("[news] 读取评论失败，返回空列表：", error);
    return [];
  }
}

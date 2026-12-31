import config from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import type { SiteSetting } from "@/payload-types";

export type HeaderBannerSettings = NonNullable<SiteSetting["headerBanner"]>;

/**
 * 读取网站设置；未配置/连不上时返回 null，前台不渲染 banner。
 * Banner 很少变，缓存 60 秒，避免每次页面导航都查数据库拖慢切换。
 */
export const getHeaderBanner = unstable_cache(
  async (): Promise<HeaderBannerSettings | null> => {
  if (!process.env.DATABASE_URI) return null;
  try {
    const payload = await getPayload({ config });
    const settings = await payload.findGlobal({
      slug: "site-settings",
      depth: 0,
      overrideAccess: false,
    });
    return settings.headerBanner ?? null;
  } catch (error) {
    console.error("[site-settings] 读取网站设置失败：", error);
    return null;
  }
  },
  ["header-banner"],
  { revalidate: 60 },
);

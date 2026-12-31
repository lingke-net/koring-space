import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // OpenTunnel 测试站的 HMR 跨源放行（仅 dev 生效）
  allowedDevOrigins: ["koring.xb7wbchlow5p.opentunnel.xyz"],
  experimental: {
    // 客户端路由缓存：切回刚看过的页面不重新请求，切换更跟手
    staleTimes: { dynamic: 30, static: 180 },
  },
  // 允许用 NEXT_DIST_DIR 把构建产物与 dev 的 .next 分开，避免互相覆盖
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Flashduty RUM 错误堆栈还原：生产构建产出浏览器 sourcemap，
  // 构建后由 scripts/upload-sourcemaps.mjs 上传（Vercel build:vercel 串联）
  productionBrowserSourceMaps: true,
  // 静态素材长缓存：public 下图片/截图文件名不变时浏览器与 CDN 直接复用，
  // 避免重复下载计费。换图请换文件名，否则最长一天后才更新。
  async headers() {
    const longCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=86400, stale-while-revalidate=604800",
      },
    ];
    return [
      { source: "/images/:path*", headers: longCache },
      { source: "/screenshots/:path*", headers: longCache },
      { source: "/launcher/:path*", headers: longCache },
    ];
  },
  images: {
    localPatterns: [
      // 站内静态图片（无查询参数）
      { pathname: "/**", search: "" },
      {
        // Payload media 文件路由（S3 代理，带 prefix 查询参数）
        pathname: "/api/media/file/**",
        search: "?prefix=media",
      },
    ],
    remotePatterns: [
      {
        // Supabase Storage 公开文件（Payload media 集合）
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default withPayload(nextConfig);

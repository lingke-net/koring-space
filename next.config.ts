import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // OpenTunnel 测试站的 HMR 跨源放行（仅 dev 生效）
  allowedDevOrigins: ["koring.xb7wbchlow5p.opentunnel.xyz"],
  // Next 16.3 起 viewTransition 已稳定，无需 experimental 开关
  // 允许用 NEXT_DIST_DIR 把构建产物与 dev 的 .next 分开，避免互相覆盖
  distDir: process.env.NEXT_DIST_DIR || ".next",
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

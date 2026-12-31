#!/usr/bin/env node
/**
 * Flashduty RUM sourcemap 上传（构建后执行）。
 *
 * 用法：
 *   FLASHCAT_API_KEY=xxx node scripts/upload-sourcemaps.mjs
 * Vercel：环境变量填 FLASHCAT_API_KEY（Production），Build Command 用
 *   pnpm build:vercel   （next build && node scripts/upload-sourcemaps.mjs）
 *
 * 没配 FLASHCAT_API_KEY 时打印警告并跳过，不让构建失败。
 * service / release-version 必须与 components/rum.tsx 的 init 一致。
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const apiKey = process.env.FLASHCAT_API_KEY;
if (!apiKey) {
  console.warn(
    "[upload-sourcemaps] 未设置 FLASHCAT_API_KEY，跳过 sourcemap 上传（构建继续）。",
  );
  process.exit(0);
}

const distDir = process.env.NEXT_DIST_DIR || ".next";
const basePath = path.join(distDir, "static", "chunks");
if (!existsSync(basePath)) {
  console.warn(
    `[upload-sourcemaps] 找不到 ${basePath}，跳过 sourcemap 上传（构建继续）。`,
  );
  process.exit(0);
}

const args = [
  "-y",
  "@flashcatcloud/flashcat-cli@0.7.0",
  "sourcemaps",
  "upload",
  basePath,
  "--service",
  "koring_space",
  "--release-version",
  "0.1.0",
  "--minified-path-prefix",
  "/_next/static/chunks",
];

console.log(`[upload-sourcemaps] npx ${args.join(" ")}`);
const result = spawnSync("npx", args, {
  stdio: "inherit",
  env: { ...process.env, FLASHCAT_API_KEY: apiKey },
});
if (result.error) {
  console.warn(
    `[upload-sourcemaps] 上传工具启动失败：${result.error.message}（构建继续）`,
  );
  process.exit(0);
}
if (result.status !== 0) {
  console.warn(
    `[upload-sourcemaps] 上传失败（退出码 ${result.status}），构建继续；请检查 FLASHCAT_API_KEY 与网络。`,
  );
  process.exit(0);
}
console.log("[upload-sourcemaps] sourcemap 上传完成。");

import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import { zh } from "@payloadcms/translations/languages/zh";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Comments } from "./collections/Comments";
import { LegalDocuments } from "./collections/LegalDocuments";
import { Media } from "./collections/Media";
import { News } from "./collections/News";
import { TestingApplications } from "./collections/TestingApplications";
import { TestingInvites } from "./collections/TestingInvites";
import { TestingProjects } from "./collections/TestingProjects";
import { Users } from "./collections/Users";
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// 线上运行走 Supabase pooler（DATABASE_URI，端口 6543）；
// 迁移等需要直连的操作设 PAYLOAD_USE_DIRECT=true，走 DIRECT_DATABASE_URI（端口 5432）。
const connectionString =
  process.env.PAYLOAD_USE_DIRECT === "true" && process.env.DIRECT_DATABASE_URI
    ? process.env.DIRECT_DATABASE_URI
    : process.env.DATABASE_URI || "";

const needsSsl =
  connectionString.includes("supabase") ||
  connectionString.includes("sslmode=require");

// Supabase Storage 的 S3 兼容端点；未配置时媒体文件存本地磁盘（仅本地开发）
const s3Configured = Boolean(
  process.env.S3_BUCKET &&
    process.env.S3_ENDPOINT &&
    process.env.S3_ACCESS_KEY_ID &&
    process.env.S3_SECRET_ACCESS_KEY,
);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: "— Koring Newsroom",
      icons: {
        icon: "/run.svg",
      },
    },
    components: {
      graphics: {
        Logo: "@/components/payload/Logo#Logo",
        Icon: "@/components/payload/Icon#Icon",
      },
    },
  },
  collections: [
    Users,
    Media,
    News,
    Comments,
    LegalDocuments,
    TestingProjects,
    TestingApplications,
    TestingInvites,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  i18n: {
    supportedLanguages: { zh },
    fallbackLanguage: "zh",
  },
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString,
      max: 5,
      // Supabase 冷连接 TLS 握手较慢，5s 会误报超时
      connectionTimeoutMillis: 30000,
      ...(needsSsl ? { ssl: { rejectUnauthorized: false } } : {}),
    },
    // 开发环境自动同步表结构；生产环境走迁移文件（pnpm migrate）
    push: process.env.NODE_ENV !== "production",
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
  plugins: s3Configured
    ? [
        s3Storage({
          collections: {
            media: {
              prefix: "media",
            },
          },
          bucket: process.env.S3_BUCKET as string,
          config: {
            endpoint: process.env.S3_ENDPOINT,
            region: process.env.S3_REGION || "auto",
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
            },
            // Supabase Storage 的 S3 端点需要 path-style
            forcePathStyle: true,
          },
        }),
      ]
    : [],
});

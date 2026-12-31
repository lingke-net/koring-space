import type { CollectionConfig } from "payload";

export const LegalDocuments: CollectionConfig = {
  slug: "legal-documents",
  labels: {
    singular: "协议文档",
    plural: "协议与政策",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "type", "version", "publishedAt", "_status"],
    group: "内容",
    description:
      "用户协议、隐私策略与 Beta 测试协议的版本管理。前台 /terms、/privacy、/beta-agreement 显示各自最新已发布版本；纯文本接口 /api/legal/terms、/api/legal/privacy、/api/legal/beta 同步返回最新版。",
  },
  versions: {
    drafts: true,
  },
  access: {
    // 已发布版本公开可读；草稿仅登录的后台账号可见
    read: ({ req }) => {
      if (req.user) return true;
      return {
        _status: {
          equals: "published",
        },
      };
    },
  },
  fields: [
    {
      name: "type",
      type: "select",
      label: "类型",
      required: true,
      index: true,
      admin: { position: "sidebar" },
      options: [
        { label: "用户协议", value: "terms" },
        { label: "隐私策略", value: "privacy" },
        { label: "Beta 测试协议", value: "beta" },
      ],
    },
    {
      name: "title",
      type: "text",
      label: "标题",
      required: true,
    },
    {
      name: "version",
      type: "text",
      label: "版本号",
      admin: {
        position: "sidebar",
        description: "可选，如 2026-07-04 或 v2.1",
      },
    },
    {
      name: "publishedAt",
      type: "date",
      label: "发布日期",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly" },
        description: "前台与接口取发布日期最新的一版",
      },
    },
    {
      name: "intro",
      type: "textarea",
      label: "导语",
      admin: { description: "显示在标题下方，可选" },
    },
    {
      name: "body",
      type: "richText",
      label: "正文",
      required: true,
    },
  ],
};

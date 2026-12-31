import type { CollectionConfig } from "payload";

export const News: CollectionConfig = {
  slug: "news",
  labels: {
    singular: "文章",
    plural: "新闻动态",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedDate", "_status"],
    group: "内容",
  },
  versions: {
    drafts: true,
  },
  access: {
    // 已发布文章公开可读；草稿仅登录的后台账号可见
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
      name: "title",
      type: "text",
      label: "标题",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      label: "URL 路径",
      required: true,
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
        description: "小写字母、数字与连字符，如 launcher-1-4-release",
      },
      validate: (value: unknown) => {
        if (typeof value !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
          return "只能使用小写字母、数字与连字符";
        }
        return true;
      },
    },
    {
      name: "publishedDate",
      type: "date",
      label: "发布日期",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: {
          pickerAppearance: "dayOnly",
        },
      },
    },
    {
      name: "category",
      type: "select",
      label: "分类",
      required: true,
      defaultValue: "announcement",
      admin: {
        position: "sidebar",
      },
      options: [
        { label: "产品更新", value: "product" },
        { label: "公告", value: "announcement" },
        { label: "活动", value: "event" },
        { label: "其他", value: "other" },
      ],
    },
    {
      name: "cover",
      type: "upload",
      label: "封面图",
      relationTo: "media",
    },
    {
      name: "excerpt",
      type: "textarea",
      label: "摘要",
      admin: {
        description: "显示在新闻列表页，一到两句话",
      },
    },
    {
      name: "content",
      type: "richText",
      label: "正文",
      required: true,
    },
    {
      name: "author",
      type: "relationship",
      label: "作者",
      relationTo: "users",
      admin: {
        position: "sidebar",
      },
    },
  ],
};

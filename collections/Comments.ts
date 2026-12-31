import type { CollectionConfig } from "payload";

export const Comments: CollectionConfig = {
  slug: "comments",
  labels: {
    singular: "评论",
    plural: "评论",
  },
  admin: {
    useAsTitle: "nickname",
    defaultColumns: ["nickname", "article", "status", "createdAt"],
    group: "内容",
  },
  access: {
    // 公开只读已批准评论；后台账号可看全部
    read: ({ req }) => {
      if (req.user) return true;
      return {
        status: {
          equals: "approved",
        },
      };
    },
    // 公开可发表（状态被钩子强制为待审核）
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [
      ({ data, req }) => {
        if (!req.user) {
          data.status = "pending";
        }
        return data;
      },
    ],
  },
  fields: [
    {
      name: "article",
      type: "relationship",
      label: "文章",
      relationTo: "news",
      required: true,
      index: true,
    },
    {
      name: "nickname",
      type: "text",
      label: "昵称",
      required: true,
      maxLength: 40,
      validate: (value: unknown) => {
        if (typeof value !== "string" || !value.trim()) return "请填写昵称";
        if (value.trim().length > 40) return "昵称最长 40 个字符";
        return true;
      },
    },
    {
      name: "content",
      type: "textarea",
      label: "内容",
      required: true,
      maxLength: 1000,
      validate: (value: unknown) => {
        if (typeof value !== "string" || !value.trim()) return "请填写评论内容";
        if (value.trim().length > 1000) return "评论最长 1000 个字符";
        return true;
      },
    },
    {
      name: "status",
      type: "select",
      label: "状态",
      required: true,
      defaultValue: "pending",
      index: true,
      admin: {
        position: "sidebar",
      },
      // 公开提交不能自选状态
      access: {
        create: ({ req }) => Boolean(req.user),
        update: ({ req }) => Boolean(req.user),
      },
      options: [
        { label: "待审核", value: "pending" },
        { label: "已批准", value: "approved" },
      ],
    },
  ],
};

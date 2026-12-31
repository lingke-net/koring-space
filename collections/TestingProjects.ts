import type { CollectionConfig } from "payload";

export const TestingProjects: CollectionConfig = {
  slug: "testing-projects",
  labels: { singular: "测试项目", plural: "测试项目" },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "product", "type", "startsAt", "endsAt", "_status"],
    group: "Testing",
    description:
      "前台 /testing 列表与 /testing/<唯一ID> 详情。报名类型开放动态表单；邀请类型凭邀请链接参与；公开类型直接显示参与信息。",
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return { _status: { equals: "published" } };
    },
  },
  fields: [
    { name: "title", type: "text", label: "测试标题", required: true },
    {
      name: "slug",
      type: "text",
      label: "唯一 ID",
      required: true,
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
        description: "详情页路径 /testing/<唯一ID>，小写字母、数字与连字符",
      },
      validate: (value: unknown) => {
        if (typeof value !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
          return "只能使用小写字母、数字与连字符";
        }
        return true;
      },
    },
    { name: "product", type: "text", label: "测试产品", required: true },
    {
      name: "type",
      type: "select",
      label: "测试类型",
      required: true,
      defaultValue: "signup",
      index: true,
      admin: { position: "sidebar" },
      options: [
        { label: "报名", value: "signup" },
        { label: "邀请", value: "invite" },
        { label: "公开", value: "public" },
      ],
    },
    {
      name: "startsAt",
      type: "date",
      label: "开始时间",
      required: true,
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } },
    },
    {
      name: "endsAt",
      type: "date",
      label: "结束时间",
      required: true,
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } },
    },
    { name: "headerImage", type: "upload", label: "Header 头图", relationTo: "media" },
    {
      name: "summary",
      type: "textarea",
      label: "简介",
      admin: { description: "显示在列表卡片与详情页标题下方，一到两句话" },
    },
    { name: "content", type: "richText", label: "页面文字介绍", required: true },
    {
      name: "publicInfo",
      type: "textarea",
      label: "公开参与信息",
      admin: {
        description: "仅公开类型显示：参与方式、下载入口说明等。报名/邀请类型可留空。",
        condition: (data) => data?.type === "public",
      },
    },
    {
      name: "formFields",
      type: "array",
      label: "报名收集信息（表单字段）",
      admin: {
        description: "报名类型使用。逐项添加要收集的信息，前台自动渲染成表单。",
        condition: (data) => data?.type === "signup",
      },
      fields: [
        {
          name: "key",
          type: "text",
          label: "字段名（key）",
          required: true,
          admin: { description: "英文标识，如 platform、mcVersion" },
          validate: (value: unknown) => {
            if (typeof value !== "string" || !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(value)) {
              return "以字母开头，只用字母、数字与下划线";
            }
            return true;
          },
        },
        { name: "label", type: "text", label: "标签", required: true },
        {
          name: "fieldType",
          type: "select",
          label: "类型",
          required: true,
          defaultValue: "text",
          options: [
            { label: "单行文本", value: "text" },
            { label: "多行文本", value: "textarea" },
            { label: "单选（下拉）", value: "select" },
            { label: "单选（选项钮）", value: "radio" },
            { label: "多选", value: "checkbox" },
            { label: "邮箱", value: "email" },
            { label: "数字", value: "number" },
          ],
        },
        { name: "required", type: "checkbox", label: "必填", defaultValue: false },
        {
          name: "options",
          type: "array",
          label: "选项（单选/多选用）",
          admin: {
            condition: (_data, siblingData) =>
              ["select", "radio", "checkbox"].includes(siblingData?.fieldType),
          },
          fields: [
            { name: "label", type: "text", label: "选项文字", required: true },
            { name: "value", type: "text", label: "选项值", required: true },
          ],
        },
      ],
    },
  ],
};

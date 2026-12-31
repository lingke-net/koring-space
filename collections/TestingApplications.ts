import type { CollectionConfig } from "payload";

export const TestingApplications: CollectionConfig = {
  slug: "testing-applications",
  labels: { singular: "报名记录", plural: "测试报名与审核" },
  admin: {
    useAsTitle: "nickname",
    defaultColumns: ["nickname", "email", "project", "source", "status", "appliedAt"],
    group: "Testing",
    description:
      "审核：按项目/状态筛选，逐条修改审核状态并填写备注，用户在「我的报名」查看结果。记录由前台登录报名或接受邀请自动生成，请勿手工新建。",
  },
  access: {
    // 报名记录含个人信息：仅后台账号可读写；前台经服务端接口以登录会话校验后操作
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.project && data?.accountSub) {
          const projectId =
            typeof data.project === "object" ? data.project.id : data.project;
          data.dedupeKey = `${projectId}:${data.accountSub}`;
        }
        return data;
      },
    ],
  },
  fields: [
    {
      name: "project",
      type: "relationship",
      label: "测试项目",
      relationTo: "testing-projects",
      required: true,
      index: true,
    },
    { name: "accountSub", type: "text", label: "账号 ID（sub）", required: true, index: true },
    { name: "nickname", type: "text", label: "昵称" },
    { name: "email", type: "email", label: "邮箱" },
    {
      name: "formData",
      type: "json",
      label: "表单填写内容",
      admin: { description: "报名时填写的动态表单内容（JSON）" },
    },
    {
      name: "source",
      type: "select",
      label: "来源",
      required: true,
      defaultValue: "signup",
      index: true,
      admin: { position: "sidebar" },
      options: [
        { label: "报名", value: "signup" },
        { label: "邀请", value: "invite" },
      ],
    },
    {
      name: "status",
      type: "select",
      label: "审核状态",
      required: true,
      defaultValue: "pending",
      index: true,
      admin: { position: "sidebar" },
      options: [
        { label: "待审核", value: "pending" },
        { label: "已通过", value: "approved" },
        { label: "已拒绝", value: "rejected" },
      ],
    },
    {
      name: "reviewNote",
      type: "textarea",
      label: "审核备注",
      admin: { position: "sidebar", description: "会显示给报名用户" },
    },
    {
      name: "appliedAt",
      type: "date",
      label: "报名时间",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } },
    },
    {
      name: "dedupeKey",
      type: "text",
      label: "防重复键",
      unique: true,
      index: true,
      admin: { hidden: true },
    },
  ],
};

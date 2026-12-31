import { randomBytes } from "node:crypto";
import type { CollectionConfig } from "payload";

export const TestingInvites: CollectionConfig = {
  slug: "testing-invites",
  labels: { singular: "邀请链接", plural: "测试邀请链接" },
  admin: {
    useAsTitle: "note",
    defaultColumns: ["note", "project", "token", "usedCount", "maxUses", "expiresAt", "disabled"],
    group: "Testing",
    description:
      "为邀请制项目生成邀请链接：新建记录选项目、填可用次数与备注，点「生成链接」生成 token（或留空保存时自动生成），保存后在编辑页或列表页点「复制链接」即可发给受邀人。",
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (operation === "create" && data && !data.token) {
          data.token = randomBytes(24).toString("base64url");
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
    {
      name: "token",
      type: "text",
      label: "Token",
      unique: true,
      index: true,
      admin: {
        description: "留空保存时自动生成。邀请链接：/testing/invite/<token>",
        components: {
          Field: "@/components/payload/InviteLinkField#InviteTokenField",
          Cell: "@/components/payload/InviteLinkField#InviteLinkCell",
        },
      },
    },
    {
      name: "maxUses",
      type: "number",
      label: "可用次数",
      required: true,
      defaultValue: 1,
      min: 1,
      admin: { position: "sidebar" },
    },
    {
      name: "usedCount",
      type: "number",
      label: "已用次数",
      required: true,
      defaultValue: 0,
      min: 0,
      admin: { position: "sidebar", readOnly: true },
    },
    {
      name: "expiresAt",
      type: "date",
      label: "过期时间",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: "留空为不过期",
      },
    },
    { name: "note", type: "text", label: "备注", admin: { description: "如发给谁、什么渠道" } },
    {
      name: "disabled",
      type: "checkbox",
      label: "停用",
      defaultValue: false,
      admin: { position: "sidebar" },
    },
  ],
};

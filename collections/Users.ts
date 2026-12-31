import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    singular: "后台账号",
    plural: "后台账号",
  },
  admin: {
    useAsTitle: "email",
    group: "系统",
  },
  auth: true,
  fields: [
    {
      name: "name",
      type: "text",
      label: "显示名",
    },
  ],
};

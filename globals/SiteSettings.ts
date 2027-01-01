import type { GlobalConfig } from "payload";

const colorField = (name: string, label: string, defaultValue: string) => ({
  name,
  type: "text" as const,
  label,
  defaultValue,
  admin: { description: "CSS 颜色，如 #1d4ed8；非法值前台自动回退默认色" },
});

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "网站设置",
  admin: {
    group: "网站",
    description: "全站设置。Header Banner 显示在页面最顶部。",
  },
  access: {
    // 前台服务端读取需要公开读；写入仍需登录
    read: () => true,
  },
  fields: [
    {
      name: "headerBanner",
      type: "group",
      label: "Header Banner",
      fields: [
        {
          name: "enabled",
          type: "checkbox",
          label: "是否显示",
          defaultValue: false,
        },
        {
          name: "content",
          type: "text",
          label: "内容",
          admin: { description: "横幅文字，一句话为宜" },
        },
        {
          type: "row",
          fields: [
            colorField("backgroundColor", "背景颜色", "#1d4ed8"),
            colorField("textColor", "文字颜色", "#ffffff"),
            colorField("buttonColor", "按钮颜色", "#ffffff"),
          ],
        },
        {
          type: "row",
          fields: [
            {
              name: "showButton",
              type: "checkbox",
              label: "是否显示按钮",
              defaultValue: false,
            },
            {
              name: "buttonText",
              type: "text",
              label: "按钮文字",
              defaultValue: "查看",
            },
            {
              name: "buttonLink",
              type: "text",
              label: "按钮链接",
              admin: { description: "站内路径或完整 URL" },
            },
          ],
        },
        {
          type: "row",
          fields: [
            {
              name: "dismissible",
              type: "checkbox",
              label: "是否能被关闭",
              defaultValue: true,
            },
            {
              name: "countdownEnabled",
              type: "checkbox",
              label: "是否倒计时",
              defaultValue: false,
            },
            {
              name: "countdownTo",
              type: "date",
              label: "倒计时时间",
              admin: {
                date: { pickerAppearance: "dayAndTime" },
                description: "到时横幅自动隐藏",
              },
            },
          ],
        },
        {
          name: "mobileTextMode",
          type: "select",
          label: "手机端文字过长时",
          defaultValue: "scroll",
          options: [
            { label: "滚动播放", value: "scroll" },
            { label: "换行完整显示", value: "wrap" },
          ],
          admin: {
            description:
              "仅手机端：文字一行放不下时滚动播放或换行显示；倒计时与按钮在手机端位于第二行",
          },
        },
        {
          name: "cookieId",
          type: "text",
          label: "Cookie 记录 ID",
          defaultValue: "default",
          admin: {
            description:
              "关闭记录写入 cookie koring-banner-<ID>；换一个 ID 后已关闭的用户会重新看到横幅",
          },
        },
      ],
    },
  ],
};

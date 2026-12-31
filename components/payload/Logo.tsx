"use client";

import React from "react";

/** 后台登录页大字标识：纯文字，不用图片 logo。 */
export const Logo: React.FC = () => (
  <div
    style={{
      fontFamily:
        "'Alimama FangYuanTi', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif",
      fontSize: "2.25rem",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      lineHeight: 1.1,
      color: "var(--theme-text)",
      textAlign: "center",
    }}
  >
    Koring Newsroom
  </div>
);

export default Logo;

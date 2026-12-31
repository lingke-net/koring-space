"use client";

import React from "react";

/** 后台顶栏小字标识：纯文字，不用图片 logo。 */
export const Icon: React.FC = () => (
  <span
    style={{
      fontFamily:
        "'Alimama FangYuanTi', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif",
      fontSize: "0.95rem",
      fontWeight: 700,
      letterSpacing: "-0.01em",
      whiteSpace: "nowrap",
      color: "var(--theme-text)",
    }}
  >
    Koring Newsroom
  </span>
);

export default Icon;

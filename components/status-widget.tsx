"use client";

import { useEffect, useRef } from "react";

const WIDGET_SRC =
  "https://statuspage.flashcat.cloud/status-page-widget/1.0.1/widget.js";
const WIDGET_INTEGRITY =
  "sha384-UPNiiTsMdVbjrBGP/eTAW+OBpaWrL5bFa4L0IJkxrGelurQ+sELET6of/tdLcrOn";

let scriptPromise: Promise<void> | null = null;

function loadWidgetScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${WIDGET_SRC}"]`,
    );
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.integrity = WIDGET_INTEGRITY;
    script.crossOrigin = "anonymous";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("status widget load failed"));
    document.head.appendChild(script);
  });
  return scriptPromise;
}

/**
 * Flashduty 状态页徽章挂件：页脚 MCDA 徽章下方，全站可见。
 * 客户端动态加载脚本并创建自定义元素，避免 hydration 问题；
 * 容器预留高度，加载前后不抖动。theme=auto 跟随深浅色。
 */
export function StatusWidget() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    loadWidgetScript()
      .then(() => {
        if (cancelled || !ref.current) return;
        if (ref.current.querySelector("flashduty-status-widget")) return;
        const el = document.createElement("flashduty-status-widget");
        el.setAttribute("page", "https://status.koring.space");
        el.setAttribute("type", "badge");
        el.setAttribute("theme", "auto");
        el.setAttribute("locale", "zh");
        el.setAttribute("size", "medium");
        ref.current.appendChild(el);
      })
      .catch(() => {
        // 挂件加载失败不影响页面，容器保持占位高度
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <div ref={ref} className="mt-4 flex min-h-8 items-center" />;
}

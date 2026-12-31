"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

import { bannerCookieName, safeColor } from "@/lib/banner-utils";
import type { HeaderBannerSettings } from "@/lib/site-settings";

function remainingText(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return days > 0
    ? `${days} 天 ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/**
 * 顶部 Header Banner。服务端已按 enabled 与关闭 cookie 决定是否渲染，
 * 这里处理倒计时与关闭（写 cookie 并收起顶部占位）。
 */
export function HeaderBanner({ settings }: { settings: HeaderBannerSettings }) {
  const [visible, setVisible] = useState(true);
  const [now, setNow] = useState(() => Date.now());

  const countdownTo = settings.countdownEnabled && settings.countdownTo
    ? new Date(settings.countdownTo).getTime()
    : null;
  const expired = countdownTo !== null && now >= countdownTo;

  useEffect(() => {
    // 已关闭过则不显示（cookie 由关闭动作写入）
    if (document.cookie.includes(`${bannerCookieName(settings.cookieId)}=`)) {
      setVisible(false);
    }
  }, [settings.cookieId]);

  useEffect(() => {
    if (countdownTo === null) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [countdownTo]);

  useEffect(() => {
    const show = visible && !expired;
    document.documentElement.style.setProperty(
      "--koring-banner-h",
      show ? "40px" : "0px",
    );
  }, [visible, expired]);

  if (!visible || expired || !settings.content) return null;

  const background = safeColor(settings.backgroundColor, "#1d4ed8");
  const foreground = safeColor(settings.textColor, "#ffffff");
  const buttonBackground = safeColor(settings.buttonColor, "#ffffff");

  const dismiss = () => {
    const name = bannerCookieName(settings.cookieId);
    document.cookie = `${name}=1; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    setVisible(false);
  };

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] flex h-10 items-center justify-center gap-3 px-10 text-sm"
      style={{ backgroundColor: background, color: foreground }}
      role="banner"
    >
      <p className="truncate">{settings.content}</p>
      {countdownTo !== null && (
        <span className="shrink-0 font-mono text-[13px] tabular-nums">
          {remainingText(countdownTo - now)}
        </span>
      )}
      {settings.showButton && settings.buttonLink && (
        <a
          href={settings.buttonLink}
          className="shrink-0 rounded-full px-3 py-0.5 text-[13px] font-medium transition-opacity hover:opacity-85"
          style={{ backgroundColor: buttonBackground, color: background }}
        >
          {settings.buttonText || "查看"}
        </a>
      )}
      {settings.dismissible !== false && (
        <button
          type="button"
          onClick={dismiss}
          aria-label="关闭横幅"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition-opacity hover:opacity-70"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

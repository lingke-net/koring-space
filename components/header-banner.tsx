"use client";

import { useEffect, useRef, useState } from "react";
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
 * 手机端滚动播放的文字：内容溢出时无缝循环滚动、左右边缘渐隐遮罩
 * （.banner-marquee 的 mask-image），放得下时静态居中且不加遮罩。
 * reduced-motion 时由 CSS 停掉动画并截断（见 globals .banner-marquee）。
 */
function MarqueeText({ content }: { content: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLElement | null>(null);
  const [overflow, setOverflow] = useState(false);
  const [duration, setDuration] = useState(12);

  useEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    const measure = () => {
      const textWidth = text.scrollWidth;
      setOverflow(textWidth > box.clientWidth + 1);
      // 约 45px/s，太短的循环会显得急促，给个下限
      setDuration(Math.max(10, textWidth / 45));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [content]);

  if (!overflow) {
    return (
      <div ref={boxRef} className="min-w-0 flex-1 overflow-hidden">
        <p ref={(el) => { textRef.current = el; }} className="truncate text-center">
          {content}
        </p>
      </div>
    );
  }

  return (
    <div ref={boxRef} className="banner-marquee min-w-0 flex-1 overflow-hidden">
      <div
        className="banner-marquee-track flex w-max whitespace-nowrap"
        style={{ animationDuration: `${duration}s` }}
      >
        <span ref={(el) => { textRef.current = el; }} className="pr-12">
          {content}
        </span>
        <span aria-hidden="true" className="pr-12">
          {content}
        </span>
      </div>
    </div>
  );
}

/**
 * 顶部 Header Banner。服务端已按 enabled 与关闭 cookie 决定是否渲染，
 * 这里处理倒计时与关闭（写 cookie 并收起顶部占位）。
 *
 * 手机端按后台 mobileTextMode 二选一：
 * - scroll（默认）：单行，文字 + 倒计时 + 按钮 + 关闭全在一行，
 *   文字区过长时滚动播放，其余元素固定不被挤走；
 * - wrap：两行，第一行文字（过长滚动播放），
 *   第二行倒计时 + 按钮居中、关闭按钮居右。
 * 桌面端保持单行。banner 实际高度实测同步到 --koring-banner-h，
 * 顶栏与占位随之对齐。
 */
export function HeaderBanner({ settings }: { settings: HeaderBannerSettings }) {
  const [visible, setVisible] = useState(true);
  const [now, setNow] = useState(() => Date.now());
  const rootRef = useRef<HTMLDivElement>(null);

  const countdownTo = settings.countdownEnabled && settings.countdownTo
    ? new Date(settings.countdownTo).getTime()
    : null;
  const expired = countdownTo !== null && now >= countdownTo;
  const show = visible && !expired && Boolean(settings.content);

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
    const root = document.documentElement;
    if (!show) {
      root.style.setProperty("--koring-banner-h", "0px");
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    const sync = () =>
      root.style.setProperty("--koring-banner-h", `${el.offsetHeight}px`);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [show]);

  if (!show) return null;

  const background = safeColor(settings.backgroundColor, "#1d4ed8");
  const foreground = safeColor(settings.textColor, "#ffffff");
  const buttonBackground = safeColor(settings.buttonColor, "#ffffff");
  const wrap = settings.mobileTextMode === "wrap";
  const dismissible = settings.dismissible !== false;
  const hasActions =
    countdownTo !== null || Boolean(settings.showButton && settings.buttonLink);

  const dismiss = () => {
    const name = bannerCookieName(settings.cookieId);
    document.cookie = `${name}=1; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    setVisible(false);
  };

  const countdown = countdownTo !== null && (
    <span className="shrink-0 font-mono text-[13px] tabular-nums">
      {remainingText(countdownTo - now)}
    </span>
  );
  const actionButton = settings.showButton && settings.buttonLink && (
    <a
      href={settings.buttonLink}
      className="shrink-0 rounded-full px-3 py-0.5 text-[13px] font-medium transition-opacity hover:opacity-85"
      style={{ backgroundColor: buttonBackground, color: background }}
    >
      {settings.buttonText || "查看"}
    </a>
  );
  const closeButton = dismissible && (
    <button
      type="button"
      onClick={dismiss}
      aria-label="关闭横幅"
      className="shrink-0 rounded-full p-1 transition-opacity hover:opacity-70"
    >
      <X className="size-4" />
    </button>
  );

  return (
    <div
      ref={rootRef}
      className="fixed inset-x-0 top-0 z-[60] text-sm"
      style={{ backgroundColor: background, color: foreground }}
      role="banner"
    >
      {/* 手机端 */}
      {wrap ? (
        <div className="flex flex-col gap-y-1 px-3 py-2 md:hidden">
          {/* 第一行文字，过长滚动播放 */}
          <div className="flex w-full min-w-0">
            <MarqueeText content={settings.content ?? ""} />
          </div>
          {/* 第二行倒计时 + 按钮居中，关闭按钮居右 */}
          {(hasActions || dismissible) && (
            <div className="relative flex min-h-6 items-center justify-center gap-3 px-8">
              {countdown}
              {actionButton}
              {dismissible && (
                <button
                  type="button"
                  onClick={dismiss}
                  aria-label="关闭横幅"
                  className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full p-1.5 transition-opacity hover:opacity-70"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        /* 单行：文字滚动区 + 倒计时 + 按钮 + 关闭，全在一行 */
        <div className="flex items-center gap-2 px-3 py-2 md:hidden">
          <MarqueeText content={settings.content ?? ""} />
          {countdown}
          {actionButton}
          {closeButton}
        </div>
      )}
      {/* 桌面端单行，关闭按钮绝对定位右上角 */}
      <div className="relative hidden h-10 items-center justify-center gap-3 px-10 md:flex">
        <p className="min-w-0 truncate">{settings.content}</p>
        {countdown}
        {actionButton}
        {dismissible && (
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
    </div>
  );
}

import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

/**
 * Launcher 产品页卡片基元 —— 苹果产品页式 bento：
 * 统一浅灰底（深色模式深灰）、大圆角、无彩色底、无渐变；
 * 卡内左上灰色小标签、短标题、一句正文，配图只用对应功能的真实界面。
 */

export function BentoCard({
  className = "",
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <Reveal delay={delay} y={20} className={className}>
      <article className="h-full overflow-hidden rounded-[24px] bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        {children}
      </article>
    </Reveal>
  );
}

export function CardHead({
  eyebrow,
  title,
  desc,
  large = false,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  large?: boolean;
}) {
  return (
    <div className={large ? "p-8 pb-0 md:p-10 md:pb-0" : "p-7 pb-0 md:p-8 md:pb-0"}>
      <p className="text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6]">{eyebrow}</p>
      <h3
        className={`mt-2 font-display tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] ${
          large ? "text-3xl leading-snug md:text-4xl" : "text-2xl leading-snug"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-2.5 ${large ? "max-w-xl" : "max-w-md"} text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]`}
      >
        {desc}
      </p>
    </div>
  );
}

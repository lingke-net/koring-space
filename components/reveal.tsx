"use client";

/**
 * Claude 式动效基元：
 * - 缓动统一 cubic-bezier(0.22, 1, 0.36, 1)（easeOutQuint），时长 0.7–0.9s
 * - 标题逐词从遮罩下方升起，stagger 60ms
 * - 区块滚动进入视口时淡入 + 上移 24px，只播一次
 * - prefers-reduced-motion 时直接呈现终态
 */
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** 首屏入场（不等滚动）：淡入上移，delay 做 stagger */
export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** 标题逐词揭示：每词在 overflow-hidden 遮罩里从下方升起 */
export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  // 中文按字、英文按词切分
  const raw = text.match(/[A-Za-z0-9]+|\s+|./g) ?? [];
  // 标点粘回前一个 token，避免被挤到行首
  const tokens: string[] = [];
  for (const t of raw) {
    if (/^[，。、；：！？,.!?;:]/.test(t) && tokens.length) tokens[tokens.length - 1] += t;
    else tokens.push(t);
  }
  return (
    <span className={className} aria-label={text}>
      {tokens.map((t, i) =>
        /^\s+$/.test(t) ? (
          <span key={i}> </span>
        ) : (
          <span
            key={i}
            aria-hidden
            className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: delay + i * 0.045, ease: EASE }}
            >
              {t}
            </motion.span>
          </span>
        ),
      )}
    </span>
  );
}

"use client";

/** Claude 式产品展示基元：大图视差、眉题、章节标题、底部 CTA */
import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-sm font-medium text-[#c15f3c] dark:text-[#e08a63]">{children}</p>
  );
}

export function ParallaxShot({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.35"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 56, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.97, 1]);
  return (
    <motion.div ref={ref} style={{ y, scale }}>
      <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_32px_80px_-32px_rgba(60,45,25,0.35)]">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1000}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <p className="mt-4 text-center text-xs text-muted-foreground">{caption}</p>
      )}
    </motion.div>
  );
}

export function NumberedProps({
  items,
}: {
  items: { title: string; desc: string }[];
}) {
  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-8">
      {items.map((it, i) => (
        <Reveal key={it.title} delay={i * 0.12}>
          <p className="font-mono text-sm text-[#c15f3c] dark:text-[#e08a63]">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-4 font-display text-2xl tracking-tight">{it.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {it.desc}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

export function FeatureRow({
  eyebrow,
  title,
  desc,
  points,
  src,
  alt,
  flip = false,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  points: string[];
  src: string;
  alt: string;
  flip?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <Reveal className={flip ? "md:order-2" : undefined}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-4 font-display text-3xl leading-snug tracking-tight md:text-4xl md:leading-[1.2]">
          {title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{desc}</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] leading-relaxed">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#c15f3c] dark:bg-[#e08a63]" />
              <span className="text-muted-foreground">{p}</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={0.15} className={flip ? "md:order-1" : undefined}>
        <ParallaxShot src={src} alt={alt} />
      </Reveal>
    </div>
  );
}

export function DarkCta({
  title,
  desc,
  href,
  label,
  children,
}: {
  title: ReactNode;
  desc: string;
  href: string;
  label: string;
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <div className="rounded-[2rem] bg-foreground px-7 py-14 text-center text-background md:px-14 md:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-background/70">
          {desc}
        </p>
        <Link
          href={href}
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm text-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
        >
          {label}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
        {children}
      </div>
    </Reveal>
  );
}

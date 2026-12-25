"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Layers,
  ListOrdered,
  Package,
  Palette,
  UserRound,
  Wrench,
} from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";

const features = [
  {
    icon: Layers,
    title: "多实例管理",
    desc: "多个 Minecraft 版本与模组配置同时存在，互不干扰，想玩哪个点哪个。",
  },
  {
    icon: UserRound,
    title: "账户系统",
    desc: "支持微软 OAuth 与离线登录，多个账号之间安全切换。",
  },
  {
    icon: Wrench,
    title: "版本安装",
    desc: "Vanilla、Fabric、Forge、Quilt 等主流版本，一键装好。",
  },
  {
    icon: Palette,
    title: "个性化背景",
    desc: "背景图、颜色、模糊与视差效果都可以调，启动器长成你喜欢的样子。",
  },
  {
    icon: Package,
    title: "Mod 管理",
    desc: "集成 Modrinth 与 CurseForge，搜索、安装一气呵成，不用切来切去。",
  },
  {
    icon: ListOrdered,
    title: "任务队列",
    desc: "下载、安装、更新排队执行，进度随时看得见。",
  },
];

/** 启动器界面示意（纯 CSS 绘制，非真实截图） */
function LauncherMock() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.35"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 56, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.97, 1]);

  const instances = [
    { name: "生存服 · 1.21.4", meta: "Fabric · 42 个模组", active: true },
    { name: "原版 · 1.21.4", meta: "Vanilla", active: false },
    { name: "整合包测试", meta: "Forge · 118 个模组", active: false },
  ];

  return (
    <motion.div ref={ref} style={{ y, scale }} className="mx-auto mt-16 max-w-4xl md:mt-20">
      <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card text-left shadow-[0_32px_80px_-32px_rgba(60,45,25,0.35)]">
        <div className="flex items-center gap-2 border-b border-border/70 px-5 py-3.5">
          <span className="size-2.5 rounded-full bg-[#e08a63]" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="ml-3 text-xs text-muted-foreground">Koring Launcher</span>
        </div>
        <div className="grid sm:grid-cols-[220px_1fr]">
          <aside className="hidden border-r border-border/70 p-4 sm:block">
            <p className="px-2 text-xs font-medium text-muted-foreground">实例</p>
            <ul className="mt-3 space-y-1">
              {instances.map((ins) => (
                <li
                  key={ins.name}
                  className={
                    ins.active
                      ? "rounded-xl bg-secondary px-3 py-2.5"
                      : "rounded-xl px-3 py-2.5 text-muted-foreground"
                  }
                >
                  <p className="text-sm font-medium text-foreground">{ins.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{ins.meta}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 px-2 text-xs font-medium text-muted-foreground">账户</p>
            <div className="mt-3 flex items-center gap-2.5 px-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#366EFA]/15 text-xs font-medium text-[#366EFA]">
                K
              </span>
              <div>
                <p className="text-sm font-medium">微软账户</p>
                <p className="text-xs text-muted-foreground">已登录</p>
              </div>
            </div>
          </aside>
          <div className="p-6 md:p-8">
            <p className="text-sm text-muted-foreground">下午好</p>
            <p className="mt-1 font-display text-2xl tracking-tight md:text-3xl">
              生存服 · 1.21.4
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-border/70 px-4 py-3 text-sm">
                <span>正在下载更新</span>
                <span className="font-mono text-xs text-muted-foreground">62%</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-border/70 px-4 py-3 text-sm">
                <span>模组已是最新</span>
                <span className="font-mono text-xs text-muted-foreground">42 / 42</span>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background">
                启动游戏
                <ArrowRight className="size-4" />
              </span>
              <span className="text-sm text-muted-foreground">上次游玩 · 昨天</span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">界面示意</p>
    </motion.div>
  );
}

export default function LauncherPage() {
  return (
    <div>
      {/* ===== Hero ===== */}
      <section className="pb-24 pt-20 text-center md:pb-32 md:pt-28">
        <Rise>
          <p className="text-sm font-medium text-[#c15f3c] dark:text-[#e08a63]">
            Koring Launcher · 科灵启动器
          </p>
        </Rise>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.5rem,6.5vw,5rem)] leading-[1.08] tracking-tight">
          <WordReveal text="下一次冒险，" delay={0.1} />
          <br />
          <WordReveal text="从这里开始。" delay={0.4} />
        </h1>
        <Rise delay={0.8}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            基于 Electron 的现代化 Minecraft 启动器。版本、模组、账户都收拾好，
            你只管点下启动。
          </p>
        </Rise>
        <Rise delay={0.95}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/launcher/download"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              立即下载
            </Link>
            <a
              href="https://github.com/lingke-net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm transition-colors duration-300 hover:border-foreground/30"
            >
              GitHub
              <ArrowUpRight className="size-4 text-muted-foreground" />
            </a>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            预览版本已发布 · 正在接受测试 ·{" "}
            <Link href="/launcher/join-beta" className="link-slide text-foreground">
              获取测试版
            </Link>
          </p>
          <a
            href="https://www.mcda.cn/projects/koring-launcher"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MCDA 项目：Koring Launcher"
            className="mt-6 inline-flex rounded-lg transition-opacity hover:opacity-80"
          >
            <Image
              src="/mcda/project.svg"
              alt="MCDA 项目：Koring Launcher"
              width={1711}
              height={388}
              className="h-auto w-40"
            />
          </a>
        </Rise>

        <LauncherMock />
      </section>

      {/* ===== 功能 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <p className="text-sm font-medium text-[#c15f3c] dark:text-[#e08a63]">功能</p>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            开箱即用，不用先学一遍。
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            从安装到启动，每一步都尽量少让你操心。装好就能玩，细节慢慢调。
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.12}>
              <article className="group h-full rounded-3xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25">
                <f.icon className="size-6 text-[#c15f3c] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 dark:text-[#e08a63]" />
                <h3 className="mt-5 font-display text-xl">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="pb-24 pt-4 md:pb-32">
        <Reveal>
          <div className="rounded-[2rem] bg-foreground px-7 py-14 text-center text-background md:px-14 md:py-20">
            <h2 className="mx-auto max-w-2xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
              准备好开始了吗？
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-background/70">
              预览版正在接受测试。下载试试，有问题来社区告诉我们。
            </p>
            <Link
              href="/launcher/download"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm text-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              下载 Koring Launcher
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

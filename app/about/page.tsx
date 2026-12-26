import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";
import { DarkCta, Eyebrow } from "@/components/showcase";
import { AbstractArt } from "@/components/abstract-art";

export const metadata: Metadata = {
  title: "关于我们 — Koring Team",
  description:
    "Koring Team 是 Lingke Network 旗下 Prism Horizon 独立运营的创意工作室，为玩家与创作者构建可靠的工具。",
};

/**
 * 「关于我们」—— 参考 anthropic.com/company 编排，与首页同一套版式语言：
 * 非对称首屏（使命）→ 全幅深色带 → 我们维护的项目网格 →
 * 宣言 + 索引 → 编号原则 → 加入我们 CTA。
 * 团队叙事：本站以团队为主，产品细节在 /launcher。
 */
const projects = [
  {
    name: "Koring Launcher",
    label: "科灵启动器",
    category: "桌面工具",
    desc: "跨平台 Minecraft 桌面启动器，支持 Windows、macOS 与 Linux。",
    href: "/launcher",
    cta: "查看产品",
  },
  {
    name: "Koring Sanshe Play",
    label: "科灵散射",
    category: "平台服务",
    desc: "Minecraft 综合性一体化设施平台。",
    href: "https://docs.play.lenjing.work",
    cta: "访问项目",
  },
  {
    name: "Koring Pantoray UI",
    label: "科灵潘途锐界面库",
    category: "开发工具",
    desc: "基于 Next.js 的 UI 组件库。",
    href: "/projects#koring-pantoray-ui",
    cta: "查看项目",
  },
  {
    name: "Koring SkinEditer",
    label: "科灵绘皮",
    category: "创作工具",
    desc: "基于 Tauri 的 Minecraft 皮肤编辑器。",
    href: "/projects#koring-skinediter",
    cta: "查看项目",
  },
  {
    name: "Koring Foreign Exchange Fund",
    label: "科灵创汇基金",
    category: "创作者支持",
    desc: "100 万 RMB 创造力奖励基金。",
    href: "/projects#koring-foreign-exchange-fund",
    cta: "查看项目",
  },
  {
    name: "MChine Space",
    label: "木柴.空间",
    category: "创作者平台",
    desc: "Minecraft 创作者赞助平台，独立运营。",
    href: "https://mchine.space",
    cta: "访问项目",
  },
];

const index = [
  {
    name: "为玩家",
    desc: "我们围绕玩家做了什么",
    tag: "受众",
    href: "/for-players",
  },
  {
    name: "为创作者",
    desc: "我们围绕创作者做了什么",
    tag: "受众",
    href: "/for-creators",
  },
  {
    name: "MCDA",
    desc: "Minecraft 中国开发者联盟，Koring Team 为其成员",
    tag: "开发者联盟",
    href: "https://www.mcda.cn",
  },
  {
    name: "Koring Community",
    desc: "产品动态、使用交流与问题反馈",
    tag: "社区",
    href: "https://community.koring.space/",
  },
];

const principles = [
  {
    title: "玩家省心",
    desc: "工具把繁琐留给自己，把简单留给玩家。从启动游戏到管理实例，每一步都应当清楚、可靠。",
  },
  {
    title: "创作者被看见",
    desc: "平台与基金服务于同一件事：让认真做内容的人获得支持，让好作品抵达更多玩家。",
  },
  {
    title: "与社区共建",
    desc: "成员来自 Minecraft 玩家与开发者社区，产品动态与服务状态公开，问题在社区里直接沟通。",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* ===== 首屏：使命（与首页同构） ===== */}
      <section className="pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Rise>
              <Eyebrow>关于我们</Eyebrow>
            </Rise>
            <h1 className="mt-7 font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.12] tracking-tight">
              <WordReveal text="我们先是玩家，" delay={0.1} />
              <br />
              <WordReveal text="然后是开发者。" delay={0.35} />
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-14">
            <Rise delay={0.6}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Koring Team 是 Lingke Network 旗下 Prism Horizon
                独立运营的创意工作室。成员来自 Minecraft
                玩家与开发者社区，也是 MCDA（Minecraft
                中国开发者联盟）的成员。
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                我们的使命很简单：为玩家与创作者，
                构建可靠的工具。
              </p>
            </Rise>
            <Rise delay={0.78}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                >
                  查看我们的项目
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="https://community.koring.space/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm transition-colors duration-300 hover:border-foreground/30"
                >
                  加入社区
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Rise>
          </div>
        </div>
        <Reveal>
          <div className="mx-auto mt-20 max-w-5xl overflow-hidden rounded-xl border border-border">
            <AbstractArt variant="blocks" />
          </div>
        </Reveal>
      </section>

      {/* ===== 全幅深色带：使命（与首页同构） ===== */}
      <section className="relative left-1/2 w-screen -translate-x-1/2 bg-neutral-950 text-neutral-50 dark:bg-neutral-900">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 md:py-32">
          <Reveal>
            <p className="text-sm font-medium text-neutral-400">我们的使命</p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1.1] tracking-tight">
              降低游玩与创作的门槛。
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">
              每个项目独立运营，共同服务于同一件事：
              让玩家只管玩，让好作品被看见。
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== 我们维护的项目（与首页项目网格同构） ===== */}
      <section id="projects" className="scroll-mt-24 py-20 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>项目</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                我们维护的项目
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              工具、平台与创作者支持。各项目独立运营，
              共同服务于 Minecraft 生态。
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const inner = (
              <>
                <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-muted-foreground">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{p.category}</span>
                </div>
                <h3 className="mt-10 font-display text-xl font-semibold tracking-tight">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                {p.cta && (
                  <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                    {p.cta}
                    <ArrowUpRight className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                )}
              </>
            );
            const cardClass =
              "group block h-full rounded-xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25";
            return (
              <Reveal key={p.name} delay={Math.min(i * 0.08, 0.4)}>
                {p.href.startsWith("/") ? (
                  <Link href={p.href} className={cardClass}>
                    {inner}
                  </Link>
                ) : p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cardClass}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ===== 宣言 + 索引（与首页同构） ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Eyebrow>我们的立场</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-snug tracking-tight md:text-[2.6rem] md:leading-[1.2]">
              工具应当可靠，
              <br />
              创作应当被支持。
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              这是我们做每一个项目时，都会回头确认的两件事。
              产品动态、服务状态与社区交流始终公开。
            </p>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
            <ul>
              {index.map((row) => (
                <li key={row.name} className="border-t border-border/70 last:border-b">
                  <a
                    href={row.href}
                    {...(row.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-baseline justify-between gap-6 py-5"
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-display text-lg font-medium tracking-tight">
                        {row.name}
                        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {row.desc}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {row.tag}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ===== 编号原则（与首页同构） ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>了解更多</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            我们做事的原则
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <p className="font-mono text-sm text-blue-600 dark:text-blue-400">
                {String(i + 1).padStart(2, "0")}
                <span className="text-muted-foreground">
                  {" / "}
                  {String(principles.length).padStart(2, "0")}
                </span>
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 加入我们 ===== */}
      <section className="pb-24 pt-4 md:pb-32">
        <DarkCta
          title={<>加入我们</>}
          desc="社区里有产品动态、使用交流与问题反馈。合作、媒体与项目咨询，欢迎来信。"
          href="https://community.koring.space/"
          label="加入社区"
        >
          <p className="mt-6 text-sm text-background/60">
            或写信至{" "}
            <a href="mailto:hi@lenjing.email" className="link-slide">
              hi@lenjing.email
            </a>
          </p>
        </DarkCta>
      </section>
    </div>
  );
}

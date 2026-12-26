import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";
import { DarkCta, Eyebrow } from "@/components/showcase";

/**
 * Koring Team 首页 —— 只介绍组织与项目，编排参考 anthropic.com：
 * 非对称首屏（左宣言 / 右使命段）→ 全幅深色代表项目带 →
 * 带元数据的项目卡片网格 → 宣言 + 索引列表 → 编号原则 → 联系。
 * 只借编排结构；字体无衬线、配色中性白灰、圆角克制（用户已定）。
 * 产品细节在 /launcher，首页不展开。信息来自本站原有内容，不编造。
 */
// TODO(测试素材): 用户提供的 claude webm 测试链接填这里，上线前必须替换为自有素材。
const BANNER_VIDEO_SRC = "https://assets.claude.com/2176f442516016ae70236d426c544a7d99f46931.webm";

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

/** 宣言右侧索引：组织入口一览，行间发丝线、右侧分类标签 */
const index = [
  {
    name: "Koring Community",
    desc: "产品动态、使用交流与问题反馈",
    tag: "社区",
    href: "https://community.koring.space/",
  },
  {
    name: "Koring Status",
    desc: "各服务的实时运行状态与历史可用性",
    tag: "服务状态",
    href: "https://status.koring.space",
  },
  {
    name: "MCDA",
    desc: "Minecraft 中国开发者联盟，Koring Team 为组织成员",
    tag: "开发者联盟",
    href: "https://www.mcda.cn",
  },
  {
    name: "hi@lenjing.email",
    desc: "合作、媒体与项目咨询",
    tag: "联系",
    href: "mailto:hi@lenjing.email",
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

const underline = "hero-underline";

export default function HomePage() {
  return (
    <div>
      {/* ===== 首屏：非对称宣言（左大标题 / 右使命段） ===== */}
      <section className="pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Rise>
              <Eyebrow>Koring Team</Eyebrow>
            </Rise>
            <h1 className="mt-7 font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.12] tracking-tight">
              <WordReveal text="为" delay={0.1} />
              <a href="/for-players" className={underline} style={{ "--u-delay": "0.65s" } as CSSProperties}>
                <WordReveal text="玩家" delay={0.16} />
              </a>
              <WordReveal text="与" delay={0.26} />
              <a href="/for-creators" className={underline} style={{ "--u-delay": "0.85s" } as CSSProperties}>
                <WordReveal text="创作者" delay={0.32} />
              </a>
              <WordReveal text="，构建可靠的工具。" delay={0.46} />
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-14">
            <Rise delay={0.6}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Koring Team 是 Lingke Network 旗下 Prism Horizon
                独立运营的创意工作室。我们维护桌面启动器、服务器设施平台、
                皮肤编辑工具与创作者赞助平台，并通过创汇基金支持社区创作者。
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                每个项目独立运营，共同服务于同一件事：
                降低游玩与创作的门槛。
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
      </section>

      {/* ===== 全幅深色带：代表项目（纯排版，无图） ===== */}
      <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-neutral-950 text-neutral-50 dark:bg-neutral-900">
        {/* TODO(测试素材): 横幅背景视频为用户提供的 claude webm 链接，仅供测试，
            上线前必须替换为自有素材。链接填入下方 src 后即生效；
            未填时为静态深色背景。 */}
        {BANNER_VIDEO_SRC && (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-60 motion-reduce:hidden"
            src={BANNER_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        )}
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 md:py-32">
          <Reveal>
            <p className="text-sm font-medium text-neutral-400">代表项目</p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1.1] tracking-tight">
              Koring Launcher
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">
              跨平台 Minecraft 桌面启动器。
              版本、模组与账户统一管理，装好就能玩。
            </p>
            <Link
              href="/launcher"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-neutral-50 px-7 py-3.5 text-sm text-neutral-950 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              查看产品
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== 项目：小节标签 + 带元数据的三列卡片 ===== */}
      <section id="projects" className="scroll-mt-24 py-20 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>项目</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                我们在做的项目
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              工具、平台与创作者支持。各项目独立运营，
              共同服务于 Minecraft 生态。
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const featured = i === 0;
            const inner = (
              <div className="flex h-full flex-col">
                <div className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] ${featured ? "text-neutral-400" : "text-muted-foreground"}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{p.category}</span>
                </div>
                <h3 className={`mt-14 font-display font-semibold leading-snug tracking-tight ${featured ? "text-3xl" : "text-[1.35rem]"}`}>
                  {p.name}
                </h3>
                <p className={`mt-1.5 text-sm ${featured ? "text-neutral-400" : "text-muted-foreground"}`}>{p.label}</p>
                <p className={`mt-4 max-w-md text-sm leading-relaxed ${featured ? "text-neutral-300" : "text-muted-foreground"}`}>
                  {p.desc}
                </p>
                <div className="mt-auto pt-10">
                  {p.cta ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                      {p.cta}
                      <ArrowUpRight className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  ) : (
                    <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${featured ? "text-neutral-500" : "text-muted-foreground/70"}`}>Koring Team</span>
                  )}
                </div>
              </div>
            );
            const cardClass = featured
              ? "group block h-full bg-neutral-950 p-8 text-neutral-50 transition-colors duration-500 hover:bg-neutral-900 sm:col-span-2 lg:col-span-2"
              : "group block h-full bg-card p-8 transition-colors duration-500 hover:bg-muted/60";
            return (
              <Reveal key={p.name} delay={Math.min(i * 0.08, 0.4)} className={featured ? "sm:col-span-2 lg:col-span-2" : i === projects.length - 1 ? "sm:col-span-2 lg:col-span-3" : undefined}>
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

      {/* ===== 宣言 + 索引列表 ===== */}
      <section
        id="community"
        className="scroll-mt-24 border-t border-border/70 py-20 md:py-28"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Eyebrow>我们的立场</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-snug tracking-tight md:text-[2.6rem] md:leading-[1.2]">
              降低游玩与创作的门槛，
              <br />
              让好作品被看见。
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Koring Team 的成员来自 Minecraft 玩家与开发者社区，
              也是 MCDA（Minecraft 中国开发者联盟）组织成员。
              社区交流与服务状态始终公开。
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

      {/* ===== 编号原则 ===== */}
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

      {/* ===== 联系 ===== */}
      <section className="pb-24 pt-4 md:pb-32">
        <DarkCta
          title={<>与 Koring Team 联系</>}
          desc="合作、媒体与项目咨询，欢迎来信。"
          href="mailto:hi@lenjing.email"
          label="hi@lenjing.email"
        >
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-background/60">
            <Mail className="size-4" />
            我们会尽快回复
          </p>
        </DarkCta>
      </section>
    </div>
  );
}

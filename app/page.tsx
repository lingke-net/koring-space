import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";

/**
 * Koring Team 作品集
 * 品牌前缀规则：
 *   - Koring Launcher / Koring Pantoray UI / Koring Foreign Exchange Fund
 *     → 已自带 Koring 前缀
 *   - Sanshe Play / SkinEditer
 *     → 加 Koring 前缀（Koring Sanshe Play / Koring SkinEditer）
 *   - MChine Space → 独立运营，不加前缀
 */
const projects = [
  {
    name: "Koring Launcher",
    label: "科灵启动器",
    desc: "基于 Electron 的现代化 Minecraft 启动器",
    status: "预览版",
    href: "/launcher",
  },
  {
    name: "Koring Sanshe Play",
    label: "科灵散射",
    desc: "Minecraft 综合性一体化设施平台",
    href: "https://docs.play.lenjing.work",
  },
  {
    name: "Koring Pantoray UI",
    label: "科灵潘途锐界面库",
    desc: "基于 Next.js 的 UI 组件库",
    status: "开发中",
    href: "",
  },
  {
    name: "Koring SkinEditer",
    label: "科灵绘皮",
    desc: "基于 Tauri 的 Minecraft 皮肤编辑器",
    status: "封测中",
    href: "",
  },
  {
    name: "Koring Foreign Exchange Fund",
    label: "科灵创汇基金",
    desc: "100 万 RMB 创造力奖励基金",
    status: "邀请制",
    href: "",
  },
  {
    name: "MChine Space",
    label: "木柴.空间",
    desc: "Minecraft 创作者赞助平台（独立运营）",
    href: "https://mchine.space",
  },
];

const pillars = [
  {
    title: "好用的工具",
    desc: "启动器、皮肤编辑器，把每天都要用的东西做顺手，准备工作少折腾一点。",
  },
  {
    title: "被看见的创作",
    desc: "木柴.空间和创汇基金，让做得好的内容和创作者拿到应有的关注与回报。",
  },
  {
    title: "有归属的社区",
    desc: "玩家和创作者在一个地方说话、反馈、一起把事情往前推。",
  },
];

const communityLinks = [
  {
    name: "Koring Community",
    desc: "与玩家和创作者交流分享，获取第一手动态与支持。",
    domain: "community.koring.space",
    href: "https://community.koring.space/",
  },
  {
    name: "Koring Status",
    desc: "查看 Koring 各服务的实时运行状态与历史可用性。",
    domain: "status.koring.space",
    href: "https://status.koring.space",
  },
];

const faqs = [
  {
    q: "Koring Launcher 是官方启动器吗？",
    a: "不是。Koring Launcher 是一个非官方的 Minecraft 启动器，与 Mojang Studios、Microsoft 或他们位于中国大陆的代理公司之间并无任何从属或关联。",
  },
  {
    q: "Koring Launcher 现在可以下载吗？",
    a: "预览版本已发布并正在接受测试，你可以前往下载中心获取最新版本，也欢迎在试用后向我们反馈问题。",
  },
  {
    q: "如何加入 Koring 社区？",
    a: "访问 community.koring.space 加入 Koring Community，与玩家和创作者交流分享，获取第一手动态与支持。",
  },
  {
    q: "服务出问题了，去哪里确认？",
    a: "在 status.koring.space 查看 Koring 各服务的实时运行状态与历史可用性。",
  },
  {
    q: "什么是创汇基金？",
    a: "Koring Foreign Exchange Fund 是一笔 100 万 RMB 的创造力奖励基金，采用邀请制，用于赋能社区中的优秀创作者。",
  },
  {
    q: "如何联系你们？",
    a: "发送邮件至 hi@lenjing.email，我们会尽快回复。",
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-sm font-medium text-[#c15f3c] dark:text-[#e08a63]">{children}</p>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* ===== Hero ===== */}
      <section className="pb-24 pt-20 md:pb-32 md:pt-32">
        <Rise>
          <Eyebrow>Prism Horizon · 棱镜视界旗下创意工作室</Eyebrow>
        </Rise>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6.5vw,5rem)] leading-[1.08] tracking-tight">
          <WordReveal text="为 Minecraft 做工具，" delay={0.1} />
          <br />
          <WordReveal text="也为创作者留个位置。" delay={0.45} />
        </h1>
        <Rise delay={0.85}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            我们是 Koring Team。从启动器到创作者赞助平台，
            做的事情不多，就是把工具做好用，让创作被看见。
          </p>
        </Rise>
        <Rise delay={1}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/launcher"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              了解 Koring Launcher
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="https://community.koring.space/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm transition-colors duration-300 hover:border-foreground/30"
            >
              加入社区
              <ArrowUpRight className="size-4 text-muted-foreground" />
            </a>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
            </span>
            Koring Launcher 预览版已发布，正在接受测试
          </p>
        </Rise>
      </section>

      {/* ===== 使命 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>我们的使命</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            让热爱 Minecraft 的每一个人，
            都能找到自己的位置。
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <article className="group h-full rounded-3xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25">
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-xl">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 项目 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>我们的项目</Eyebrow>
          <h2 className="mt-5 font-display text-3xl tracking-tight md:text-5xl">
            正在做的事
          </h2>
        </Reveal>
        <ul className="mt-12">
          {projects.map((p, i) => {
            const inner = (
              <>
                <span className="w-8 shrink-0 pt-1 font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-display text-xl tracking-tight md:text-2xl">
                      {p.name}
                    </span>
                    <span className="text-sm text-muted-foreground">{p.label}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                </div>
                {p.status && (
                  <span className="hidden shrink-0 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground sm:block">
                    {p.status}
                  </span>
                )}
                <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </>
            );
            const rowClass =
              "group -mx-4 flex items-start gap-4 rounded-2xl border-t border-border/70 px-4 py-6 transition-colors duration-500 hover:bg-card md:gap-8";
            return (
              <Reveal key={p.name} delay={Math.min(i * 0.07, 0.35)} y={16}>
                <li className="last:border-b last:border-border/70">
                  {p.href.startsWith("/") ? (
                    <Link href={p.href} className={rowClass}>
                      {inner}
                    </Link>
                  ) : p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                      {inner}
                    </a>
                  ) : (
                    <div className={rowClass}>{inner}</div>
                  )}
                </li>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* ===== 社区 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>社区</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            与玩家和创作者在一起。
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            交流、反馈、一起把事情做好。服务状态也可以随时查看。
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {communityLinks.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.12}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-3xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl">{c.name}</h3>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
                <p className="mt-5 font-mono text-xs text-muted-foreground">{c.domain}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 问答 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>快速问答</Eyebrow>
          <h2 className="mt-5 font-display text-3xl tracking-tight md:text-5xl">
            常见的问题
          </h2>
        </Reveal>
        <div className="mt-12 max-w-3xl">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i * 0.06, 0.3)} y={14}>
              <details className="group border-t border-border/70 py-5 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-4 shrink-0 text-muted-foreground transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 联系 ===== */}
      <section className="pb-24 pt-4 md:pb-32">
        <Reveal>
          <div className="rounded-[2rem] bg-foreground px-7 py-14 text-background md:px-14 md:py-20">
            <h2 className="max-w-2xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
              下一份灵感，
              <br />
              也许来自你。
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-background/70">
              有想法、有反馈，或者想一起做点什么，写封邮件过来。
            </p>
            <a
              href="mailto:hi@lenjing.email"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm text-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              hi@lenjing.email
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

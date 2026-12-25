import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Plus } from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";
import {
  DarkCta,
  Eyebrow,
  FeatureRow,
  NumberedProps,
  ParallaxShot,
} from "@/components/showcase";

/**
 * Koring Team 首页 —— 按 claude.com 的内容编排重写：
 * 首屏大标题 → 产品界面大图 → 01/02/03 价值主张 → 特性图文交替 →
 * 状态条 → 项目矩阵 → 社区 → FAQ → 底部 CTA。
 * 文案事实来源：koring-launcher README 与本站原有内容，不编造数据。
 */
const projects = [
  { name: "Koring Launcher", label: "科灵启动器", desc: "装好就能玩的 Minecraft 启动器", status: "预览版", href: "/launcher" },
  { name: "Koring Sanshe Play", label: "科灵散射", desc: "Minecraft 综合性一体化设施平台", href: "https://docs.play.lenjing.work" },
  { name: "Koring Pantoray UI", label: "科灵潘途锐界面库", desc: "基于 Next.js 的 UI 组件库", status: "开发中", href: "" },
  { name: "Koring SkinEditer", label: "科灵绘皮", desc: "基于 Tauri 的 Minecraft 皮肤编辑器", status: "封测中", href: "" },
  { name: "Koring Foreign Exchange Fund", label: "科灵创汇基金", desc: "100 万 RMB 创造力奖励基金", status: "邀请制", href: "" },
  { name: "MChine Space", label: "木柴.空间", desc: "Minecraft 创作者赞助平台（独立运营）", href: "https://mchine.space" },
];

const faqs = [
  {
    q: "Koring Launcher 是官方启动器吗？",
    a: "不是。Koring Launcher 是一个非官方的 Minecraft 启动器，与 Mojang Studios、Microsoft 或他们位于中国大陆的代理公司之间并无任何从属或关联。",
  },
  {
    q: "现在可以下载吗？",
    a: "预览版已发布并正在接受测试，支持 Windows、macOS 和 Linux。前往下载中心获取最新版本，试用后欢迎来社区反馈问题。",
  },
  {
    q: "我已经有游戏目录了，要重新下载吗？",
    a: "不用。启动器支持多个 .minecraft 目录，已有的版本可以一键导入；切换版本隔离方式时也不会搬动你已有的文件。",
  },
  {
    q: "游戏崩了怎么办？",
    a: "日志页会分析崩溃报告和最新日志，给出一句结论、判断依据和修复建议。内置二十多条常见原因，没命中规则时也会给一份排查顺序，而不是只甩回原始日志。",
  },
  {
    q: "如何加入社区？服务出问题去哪确认？",
    a: "访问 community.koring.space 加入 Koring Community；各服务的运行状态可以在 status.koring.space 查看。",
  },
  {
    q: "如何联系你们？",
    a: "发送邮件至 hi@lenjing.email，我们会尽快回复。",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* ===== 首屏 ===== */}
      <section className="pb-20 pt-20 text-center md:pb-24 md:pt-28">
        <Rise>
          <Eyebrow>Koring Team · Prism Horizon 旗下创意工作室</Eyebrow>
        </Rise>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[1.08] tracking-tight">
          <WordReveal text="装好就能玩的" delay={0.1} />
          <br />
          <WordReveal text="Minecraft 启动器。" delay={0.4} />
        </h1>
        <Rise delay={0.8}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            不同版本、不同加载器，各自成一个实例，互不干扰。
            启动前先帮你把文件和依赖检查一遍，缺什么补什么，崩了也告诉你为什么。
          </p>
        </Rise>
        <Rise delay={0.95}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/launcher/download"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              下载 Koring Launcher
            </Link>
            <Link
              href="/launcher"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm transition-colors duration-300 hover:border-foreground/30"
            >
              看看它能做什么
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
            </span>
            预览版已发布，正在接受测试 · Windows / macOS / Linux
          </p>
        </Rise>
        <div className="mx-auto mt-16 max-w-5xl md:mt-20">
          <ParallaxShot
            src="/screenshots/launcher-home.png"
            alt="Koring Launcher 主界面与通知中心"
            caption="Koring Launcher 主界面与通知中心（界面模拟）"
            priority
          />
        </div>
      </section>

      {/* ===== 01 / 02 / 03 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>为什么做它</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            启动器要解决的，
            <br />
            其实就三件事。
          </h2>
        </Reveal>
        <div className="mt-14">
          <NumberedProps
            items={[
              {
                title: "装得上",
                desc: "新建实例或导入已有目录，版本、加载器、模组一次配齐。下载源内置 BMCLAPI 镜像与 Mojang 官方源，慢的时候至少知道慢在哪。",
              },
              {
                title: "启动得起来",
                desc: "点下启动之后、游戏打开之前，先核对版本文件、客户端 JAR 和依赖库。缺了就明确告诉你缺什么，一键补全，不带着半套文件硬拉起来。",
              },
              {
                title: "出了问题看得懂",
                desc: "崩溃分析读完报告和日志，给结论、依据和修复办法。内存不够、Java 版本不对、模组冲突——先说清是哪一种，再动手。",
              },
            ]}
          />
        </div>
      </section>

      {/* ===== 特性图文交替 ===== */}
      <section className="space-y-24 border-t border-border/70 py-20 md:space-y-32 md:py-28">
        <FeatureRow
          eyebrow="实例管理"
          title="每个实例，互不打扰。"
          desc="一个实例是一套独立组合：一个 Minecraft 版本、一个加载器，再加上它自己的模组、存档和配置。生存服、原版、整合包测试，各玩各的。"
          points={[
            "Forge / NeoForge / Fabric / Quilt / OptiFine 都支持",
            "实例里直接管模组、存档、截图、资源包和光影包",
            "版本隔离三档可选，切换不搬动已有文件",
          ]}
          src="/screenshots/launcher-instances.png"
          alt="Koring Launcher 实例管理界面"
        />
        <FeatureRow
          flip
          eyebrow="崩溃分析"
          title="崩了，也知道为什么。"
          desc="不用把整份日志丢给别人看。日志页分析崩溃报告和最新日志，内置二十多条常见原因——内存不足、Java 版本不对、模组冲突、缺前置、Mixin 注入失败、显卡驱动问题。"
          points={[
            "一句结论、判断依据、修复建议，一次说清",
            "没命中规则时给兜底排查顺序，不甩原始日志",
            "Java 按版本自动匹配，找不到合适的会提示",
          ]}
          src="/screenshots/launcher-crash.png"
          alt="Koring Launcher 崩溃分析界面"
        />
        <FeatureRow
          eyebrow="通知中心与任务"
          title="下载、安装、更新，都在一个地方。"
          desc="所有任务进入同一个队列，进度、日志、暂停和重试都在那里。更新在后台下载，通知中心里左滑已读、移除，像手机通知一样顺手。"
          points={[
            "任务与通知同款卡片混排，进行中的靠前",
            "更新双通道：慢走模式收正式版，跑步模式还能收测试版",
            "更新包下载后先校验完整性，再安装",
          ]}
          src="/screenshots/launcher-home.png"
          alt="Koring Launcher 通知中心"
        />
      </section>

      {/* ===== 状态条 ===== */}
      <section className="border-t border-border/70 py-14">
        <Reveal>
          <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              ["3 个平台", "Windows / macOS / Linux"],
              ["5 种加载器", "Forge 到 OptiFine"],
              ["20+ 条规则", "常见崩溃原因内置分析"],
              ["双通道更新", "正式版与测试版分开收"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-2xl tracking-tight md:text-3xl">{k}</dt>
                <dd className="mt-1.5 text-sm text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ===== 项目矩阵 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>Koring Team</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            不只是启动器。
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            从工具到创作者赞助平台，我们想让热爱 Minecraft 的每一个人，都能找到自己的位置。
          </p>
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
                    <span className="font-display text-xl tracking-tight md:text-2xl">{p.name}</span>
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
                    <Link href={p.href} className={rowClass}>{inner}</Link>
                  ) : p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className={rowClass}>{inner}</a>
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
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            {
              name: "Koring Community",
              desc: "与玩家和创作者交流分享，获取第一手动态与支持。预览版的问题和建议，也欢迎来这里说。",
              domain: "community.koring.space",
              href: "https://community.koring.space/",
            },
            {
              name: "Koring Status",
              desc: "查看 Koring 各服务的实时运行状态与历史可用性。服务出问题时，先来这里确认。",
              domain: "status.koring.space",
              href: "https://status.koring.space",
            },
          ].map((c, i) => (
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
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                <p className="mt-5 font-mono text-xs text-muted-foreground">{c.domain}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>快速问答</Eyebrow>
          <h2 className="mt-5 font-display text-3xl tracking-tight md:text-5xl">常见的问题</h2>
        </Reveal>
        <div className="mt-12 max-w-3xl">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i * 0.06, 0.3)} y={14}>
              <details className="group border-t border-border/70 py-5 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-4 shrink-0 text-muted-foreground transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 底部 CTA ===== */}
      <section className="pb-24 pt-4 md:pb-32">
        <DarkCta
          title={<>下一次冒险，<br />从这里开始。</>}
          desc="预览版正在接受测试。下载试试，有问题来社区告诉我们。"
          href="/launcher/download"
          label="下载 Koring Launcher"
        />
      </section>
    </div>
  );
}

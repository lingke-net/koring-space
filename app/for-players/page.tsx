import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";
import { DarkCta, Eyebrow, ParallaxShot } from "@/components/showcase";

export const metadata: Metadata = {
  title: "为玩家 — Koring Team",
  description:
    "我们围绕玩家做了什么：把安装做简单，把启动做可靠，把问题讲清楚。Koring Launcher 为玩家而做。",
};

/**
 * 「为玩家」—— 与首页完全同一套版式语言（anthropic 编排）：
 * 非对称首屏宣言 → 全幅深色带 → 带元数据的卡片网格 →
 * 宣言 + 索引列表 → 编号原则 → 联系 CTA。
 * 内容定位：介绍我们围绕玩家做了什么，而非功能清单。
 */
const efforts = [
  {
    name: "把安装做简单",
    label: "实例与下载",
    category: "安装",
    desc: "新建实例或导入已有目录，选择版本与加载器，文件自动补齐。三个下载源可随时切换。",
    href: "/launcher",
    cta: "查看产品",
  },
  {
    name: "把启动做可靠",
    label: "启动前核验",
    category: "启动",
    desc: "版本文件、客户端 JAR 与依赖库逐项核对，Java 按版本自动匹配。缺什么，补什么。",
    href: "/launcher",
    cta: "查看产品",
  },
  {
    name: "把问题讲清楚",
    label: "崩溃分析",
    category: "排错",
    desc: "崩溃报告给出结论、依据与修复建议，内置二十多条常见规则。问题出在哪里，一眼便知。",
    href: "/launcher",
    cta: "查看产品",
  },
  {
    name: "把等待变透明",
    label: "通知中心",
    category: "任务",
    desc: "下载与更新在后台进行，任务与通知统一呈现，进度实时可见，不必守在窗口前。",
    href: "/launcher",
    cta: "查看产品",
  },
  {
    name: "把账号管稳妥",
    label: "账号",
    category: "账号",
    desc: "离线、LittleSkin 与 Koring 账号统一管理，凭据加密保存在本机。",
    href: "/launcher",
    cta: "查看产品",
  },
  {
    name: "把更新做安静",
    label: "双通道更新",
    category: "更新",
    desc: "慢走与跑步两种通道，更新包先校验完整性再安装。升级不丢配置。",
    href: "/launcher/download",
    cta: "前往下载",
  },
];

const index = [
  {
    name: "Koring Launcher",
    desc: "跨平台 Minecraft 桌面启动器，Windows、macOS 与 Linux",
    tag: "产品",
    href: "/launcher",
  },
  {
    name: "下载中心",
    desc: "获取对应平台的安装包",
    tag: "下载",
    href: "/launcher/download",
  },
  {
    name: "Sanshe Play",
    desc: "Minecraft 综合性一体化设施平台",
    tag: "平台",
    href: "https://docs.play.lenjing.work",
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
    title: "问题可解",
    desc: "出错不可怕，可怕的是不知道为什么。我们把原因与修复方法写在明处。",
  },
  {
    title: "与社区共建",
    desc: "成员来自 Minecraft 玩家与开发者社区，产品动态与服务状态公开，问题在社区里直接沟通。",
  },
];

export default function ForPlayersPage() {
  return (
    <div>
      {/* ===== 首屏：非对称宣言（与首页同构） ===== */}
      <section className="pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.12] tracking-tight">
              <WordReveal text="把时间留给" delay={0.1} />
              <br />
              <WordReveal text="游戏本身。" delay={0.3} />
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-14">
            <Rise delay={0.6}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                安装、配置、排错，这些事不该占用游玩的时间。
                我们围绕玩家所做的一切，都是为了让启动游戏
                这件事变得简单、可靠。
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                工具把繁琐留给自己，把简单留给玩家。
              </p>
            </Rise>
            <Rise delay={0.78}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/launcher/download"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                >
                  立即下载
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/launcher"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm transition-colors duration-300 hover:border-foreground/30"
                >
                  了解 Koring Launcher
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Rise>
          </div>
        </div>
        <div className="mx-auto mt-20 max-w-5xl">
          <ParallaxShot
            src="/screenshots/launcher-home.png"
            alt="Koring Launcher 主界面与通知中心"
            caption="Koring Launcher 主界面与通知中心"
            priority
          />
        </div>
      </section>

      {/* ===== 全幅深色带（与首页同构） ===== */}
      <section className="relative left-1/2 w-screen -translate-x-1/2 bg-neutral-950 text-neutral-50 dark:bg-neutral-900">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 md:py-32">
          <Reveal>
            <p className="text-sm font-medium text-neutral-400">我们为玩家做的事</p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1.1] tracking-tight">
              装好就能玩。
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">
              版本、模组与账户统一管理，启动前逐项核验。
              这是 Koring Launcher 对玩家的承诺。
            </p>
            <Link
              href="/launcher/download"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-neutral-50 px-7 py-3.5 text-sm text-neutral-950 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              前往下载
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== 努力：带元数据的三列卡片（与首页项目网格同构） ===== */}
      <section className="py-20 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>我们为玩家做的事</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                围绕玩家，我们做了这些
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              从安装到启动，从排错到更新。
              每一件小事，都朝着同一个方向：省心。
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {efforts.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i * 0.08, 0.4)}>
              <Link
                href={p.href}
                className="group block h-full rounded-xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25"
              >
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
                <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                  {p.cta}
                  <ArrowUpRight className="size-4 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-20 grid max-w-5xl gap-10 md:grid-cols-2">
          <ParallaxShot
            src="/screenshots/launcher-instances.png"
            alt="Koring Launcher 实例页"
            caption="实例隔离，互不干扰"
          />
          <ParallaxShot
            src="/screenshots/launcher-crash.png"
            alt="Koring Launcher 崩溃分析"
            caption="崩溃原因，一目了然"
          />
        </div>
      </section>

      {/* ===== 宣言 + 索引列表（与首页同构） ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Eyebrow>我们的立场</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-snug tracking-tight md:text-[2.6rem] md:leading-[1.2]">
              降低游玩的门槛，
              <br />
              让玩家只管玩。
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Koring Team 的成员来自 Minecraft 玩家与开发者社区。
              我们先是玩家，然后才是开发者——
              工具好不好用，自己先用过。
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

      {/* ===== CTA（与首页同构） ===== */}
      <section className="pb-24 pt-4 md:pb-32">
        <DarkCta
          title={<>现在下载 Koring Launcher</>}
          desc="支持 Windows、macOS 与 Linux。装好就能玩。"
          href="/launcher/download"
          label="前往下载中心"
        />
      </section>
    </div>
  );
}

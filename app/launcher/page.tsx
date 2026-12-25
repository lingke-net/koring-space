import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bell,
  Download,
  Gauge,
  KeyRound,
  Palette,
  Plus,
  RefreshCw,
} from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";
import {
  DarkCta,
  Eyebrow,
  FeatureRow,
  NumberedProps,
  ParallaxShot,
} from "@/components/showcase";

/**
 * Koring Launcher 产品页 —— 按 claude.com 产品页编排重写：
 * 首屏 → 产品大图 → 01/02/03 → 特性图文交替 → 功能网格 →
 * 下载平台 → 产品规格 → FAQ → 底部 CTA。
 */
const gridFeatures = [
  {
    icon: Gauge,
    title: "启动前检查",
    desc: "版本文件、客户端 JAR、依赖库逐项核对，缺什么补什么。Java 按 Minecraft 版本自动匹配，也可手动指定路径、扫描本机 Java、调整内存与 JVM 参数。",
  },
  {
    icon: Download,
    title: "三个下载源",
    desc: "BMCLAPI 镜像、Mojang 官方源和自定义镜像，切换立即生效不用重启。并发线程数可调，设置页能预览当前实际生效的资源地址。",
  },
  {
    icon: KeyRound,
    title: "账号",
    desc: "支持离线账号、LittleSkin 皮肤站与 Koring 账号扫码登录，账号凭据加密保存在本机。",
  },
  {
    icon: Bell,
    title: "通知中心",
    desc: "任务与通知统一卡片样式，进行中的任务优先展示。左滑已读、移除，更新在后台下载，圆圈进度实时显示。",
  },
  {
    icon: RefreshCw,
    title: "双通道更新",
    desc: "慢走模式接收正式发布，跑步模式提前接收新版本，在「设置 → 关于」中切换。更新包下载后先校验完整性，再执行安装。",
  },
  {
    icon: Palette,
    title: "界面与个性化",
    desc: "无边框窗口、自绘标题栏、深浅色主题。背景可换颜色、渐变或自己的壁纸，调整模糊与透明度；另有减少动画、减少透明度和高对比度选项。",
  },
];

const platforms = [
  { name: "Windows", pkg: "NSIS 安装程序", note: "可自选安装目录，带桌面和开始菜单快捷方式。Windows 10 / 11（x64）" },
  { name: "macOS", pkg: "DMG / ZIP", note: "Apple Silicon 与 Intel 两种构建" },
  { name: "Linux", pkg: "AppImage", note: "加上可执行权限即可运行，主流 x64 桌面发行版" },
];

const faqs = [
  {
    q: "Koring Launcher 是官方启动器吗？",
    a: "不是。它是非官方的 Minecraft 启动器，与 Mojang Studios、Microsoft 或他们位于中国大陆的代理公司之间并无任何从属或关联。",
  },
  {
    q: "需要自己装 Java 吗？",
    a: "玩游戏需要可用的 Java，启动器会按 Minecraft 版本自动匹配和校验，找不到合适的会提示。你也可以手动指定路径或扫描本机已有的 Java。",
  },
  {
    q: "配置和账号存在哪里？升级会丢吗？",
    a: "配置、账号和崩溃日志都存在用户数据目录（Windows 下是 %APPDATA%\\Koring Launcher），不在安装目录里，升级或重装不会丢配置。",
  },
  {
    q: "支持哪些账号类型？",
    a: "离线账号、LittleSkin 皮肤站账号与 Koring 账号。账号凭据加密保存在本机用户数据目录。",
  },
  {
    q: "如何更新启动器？",
    a: "启动器内置自动更新，下载完成后校验完整性再安装。更新通道可在「设置 → 关于」中切换。",
  },
];

export default function LauncherPage() {
  return (
    <div>
      {/* ===== 首屏 ===== */}
      <section className="pb-20 pt-20 text-center md:pb-24 md:pt-28">
        <Rise>
          <Eyebrow>Koring Launcher · 科灵启动器</Eyebrow>
        </Rise>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[1.08] tracking-tight">
          <WordReveal text="Minecraft 启动器，" delay={0.1} />
          <br />
          <WordReveal text="简单、可靠。" delay={0.4} />
        </h1>
        <Rise delay={0.8}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            跨平台 Minecraft 桌面启动器。实例隔离、启动前核验、
            崩溃分析与统一任务管理，覆盖从安装到启动的完整流程。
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
              href="https://github.com/dream-pep/koring-launcher"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm transition-colors duration-300 hover:border-foreground/30"
            >
              GitHub
              <ArrowUpRight className="size-4 text-muted-foreground" />
            </a>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Windows / macOS / Linux 现已提供下载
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
        <div className="mx-auto mt-16 max-w-5xl md:mt-20">
          <ParallaxShot
            src="/screenshots/launcher-home.png"
            alt="Koring Launcher 主界面与通知中心"
            caption="Koring Launcher 主界面与通知中心"
            priority
          />
        </div>
      </section>

      {/* ===== 01 / 02 / 03 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>快速开始</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            三步进入游戏
          </h2>
        </Reveal>
        <div className="mt-14">
          <NumberedProps
            items={[
              {
                title: "下载安装",
                desc: "从下载中心获取对应平台安装包，首次启动完成语言与协议设置。",
              },
              {
                title: "建一个实例",
                desc: "新建实例或导入已有游戏目录，选择版本与加载器，所需文件自动下载补齐。",
              },
              {
                title: "点下启动",
                desc: "在首页点击「启动游戏」。文件核验与补全自动完成，游戏窗口就绪后启动器自动隐藏。",
              },
            ]}
          />
        </div>
      </section>

      {/* ===== 特性图文交替 ===== */}
      <section className="space-y-24 border-t border-border/70 py-20 md:space-y-32 md:py-28">
        <FeatureRow
          eyebrow="实例管理"
          title="实例隔离，互不干扰"
          desc="每个实例是一套独立组合：一个 Minecraft 版本、一个加载器（Forge / NeoForge / Fabric / Quilt / OptiFine），再加上它自己的模组、存档和配置。"
          points={[
            "支持多个 .minecraft 目录，已有版本一键导入",
            "实例内管理模组、存档、截图、资源包和光影包",
            "版本隔离三档：实例目录 / 版本目录 / 不隔离",
            "实例体检与一键修复，缺前置当场告诉你",
          ]}
          src="/screenshots/launcher-instances.png"
          alt="Koring Launcher 实例管理界面"
        />
        <FeatureRow
          flip
          eyebrow="崩溃分析"
          title="崩溃原因，一目了然"
          desc="日志页分析崩溃报告与最新日志，输出结论、判断依据和修复建议，内置二十多条常见崩溃规则。"
          points={[
            "内存不足、Java 版本不对、模组冲突、缺前置",
            "Mixin 注入失败、显卡驱动问题也在规则里",
            "分析结果可直接用于问题反馈",
          ]}
          src="/screenshots/launcher-crash.png"
          alt="Koring Launcher 崩溃分析界面"
        />
      </section>

      {/* ===== 功能网格 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>功能</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            完整的功能集
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gridFeatures.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.12}>
              <article className="group h-full rounded-2xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25">
                <f.icon className="size-6 text-blue-600 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 dark:text-blue-400" />
                <h3 className="mt-5 font-display text-xl">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 下载平台 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>下载与安装</Eyebrow>
          <h2 className="mt-5 font-display text-3xl tracking-tight md:text-5xl">
            选择你的平台
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12}>
              <Link
                href="/launcher/download"
                className="group block h-full rounded-2xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl tracking-tight">{p.name}</h3>
                  <Download className="size-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:translate-y-0.5 group-hover:text-foreground" />
                </div>
                <p className="mt-2 text-sm font-medium">{p.pkg}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.note}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
配置、账号与崩溃日志保存在用户数据目录，不随安装目录变动，升级与重装均会保留。
          </p>
        </Reveal>
      </section>

      {/* ===== 产品规格 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>产品规格</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            功能总览
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border/70 bg-card p-7">
              <h3 className="font-display text-xl">核心功能</h3>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                {[
                  "实例管理：新建、导入、体检与一键修复",
                  "模组、存档、截图、资源包与光影包管理",
                  "启动前文件核验与缺失补全",
                  "崩溃分析与日志管理",
                  "任务队列与通知中心",
                  "Minecraft 官方资讯",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full rounded-2xl border border-border/70 bg-card p-7">
              <h3 className="font-display text-xl">平台与账号</h3>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                {[
                  "Windows 10 / 11（x64）、macOS、Linux（x64）",
                  "Forge / NeoForge / Fabric / Quilt / OptiFine",
                  "离线账号、LittleSkin 与 Koring 账号",
                  "BMCLAPI、Mojang 官方与自定义下载源",
                  "双通道自动更新，安装前完整性校验",
                  "简体中文 / English 界面",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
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
          title={<>现在下载 Koring Launcher</>}
          desc="支持 Windows、macOS 与 Linux。"
          href="/launcher/download"
          label="下载 Koring Launcher"
        />
      </section>
    </div>
  );
}

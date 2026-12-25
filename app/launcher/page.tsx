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
 * 下载平台 → 项目状态（已可用 / 还在做）→ FAQ → 底部 CTA。
 * 文案事实来源：koring-launcher README，未开放功能如实标注。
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
    desc: "离线账号按规范生成 UUID，适合离线与局域网；支持 LittleSkin 皮肤站登录；Koring 账号扫码登录，凭据加密保存。微软正版登录核心已接入，界面入口还在完善。",
  },
  {
    icon: Bell,
    title: "通知中心",
    desc: "任务与通知同款卡片混排，进行中的靠前。左滑已读、移除，滑到底直接删除，像手机通知一样。更新下载在后台进行，进度圆圈一眼看清。",
  },
  {
    icon: RefreshCw,
    title: "双通道更新",
    desc: "慢走模式只收正式版，跑步模式还能收到测试版，在「设置 → 关于」里切换。更新包下载后先校验完整性，再安装。",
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
    q: "安装时系统提示未知发布者，正常吗？",
    a: "目前 Windows 安装包使用测试证书签名，部分系统可能提示「未知发布者」；macOS 构建暂未签名，第一次打开被拦截时，在「系统设置 → 隐私与安全」里允许即可。正式证书与公证还在做。",
  },
  {
    q: "资源中心和联机能用了吗？",
    a: "资源中心浏览与安装界面主体已完成，暂未在正式版开放；陶瓦联机已实装，以太联机还是占位。进度如实写在上面的「项目状态」里。",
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
          <WordReveal text="把折腾启动器的" delay={0.1} />
          <br />
          <WordReveal text="时间，还给游戏。" delay={0.4} />
        </h1>
        <Rise delay={0.8}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            跨平台的 Minecraft 桌面启动器。它没有把设置摊满屏，
            也不会带着缺了一半的文件硬把游戏拉起来——该检查的在启动前检查，该修的一键修好。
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
            预览版已发布 · 正在接受测试 ·{" "}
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
        <div className="mx-auto mt-16 max-w-5xl md:mt-20">
          <ParallaxShot
            src="/screenshots/launcher-home.png"
            alt="Koring Launcher 主界面与通知中心"
            caption="主界面与通知中心（界面模拟）"
            priority
          />
        </div>
      </section>

      {/* ===== 01 / 02 / 03 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>四步开始</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            从下载到进游戏，
            <br />
            不用先学一遍。
          </h2>
        </Reveal>
        <div className="mt-14">
          <NumberedProps
            items={[
              {
                title: "下载安装",
                desc: "从下载中心拿对应平台的安装包，第一次打开跟着引导走完语言、协议和设备校验。",
              },
              {
                title: "建一个实例",
                desc: "在「实例」页新建，或者导入你已有的游戏目录。版本和加载器选好，文件自动补齐。",
              },
              {
                title: "点下启动",
                desc: "回到首页点「启动游戏」。启动前检查、缺失补全都在后台完成，窗口就绪后启动器自动让开。",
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
          title="崩了，也知道为什么。"
          desc="日志页分析崩溃报告和最新日志，给出一句结论、判断依据和修复建议。内置二十多条常见原因，没命中规则时也给一份兜底排查顺序。"
          points={[
            "内存不足、Java 版本不对、模组冲突、缺前置",
            "Mixin 注入失败、显卡驱动问题也在规则里",
            "反馈问题时附上分析结果，排查快得多",
          ]}
          src="/screenshots/launcher-crash.png"
          alt="Koring Launcher 崩溃分析界面"
        />
      </section>

      {/* ===== 功能网格 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>更多细节</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            该有的，都有了。
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gridFeatures.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.12}>
              <article className="group h-full rounded-3xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25">
                <f.icon className="size-6 text-[#c15f3c] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 dark:text-[#e08a63]" />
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
            选你的平台。
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12}>
              <Link
                href="/launcher/download"
                className="group block h-full rounded-3xl border border-border/70 bg-card p-7 transition-[transform,border-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/25"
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
            配置、账号和崩溃日志存在用户数据目录，不在安装目录里，升级或重装不会丢。
            Windows 安装包目前使用测试证书签名，macOS 构建暂未签名，首次打开的系统提示是正常的。
          </p>
        </Reveal>
      </section>

      {/* ===== 项目状态 ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <Reveal>
          <Eyebrow>项目状态</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-3xl leading-snug tracking-tight md:text-5xl md:leading-[1.15]">
            做到哪了，
            <br />
            如实说。
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-border/70 bg-card p-7">
              <h3 className="font-display text-xl">已可用</h3>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                {[
                  "首页启动、启动前核验与一键补全",
                  "多目录实例管理：新建、导入、体检、修复",
                  "实例内的模组、存档、截图、资源包和日志管理",
                  "崩溃分析、Minecraft 官方资讯、任务队列与通知中心",
                  "离线 / LittleSkin 账号、设备校验与版本激活",
                  "双通道自动更新、首次启动与更新后引导",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-emerald-600" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full rounded-3xl border border-border/70 bg-card p-7">
              <h3 className="font-display text-xl">还在做</h3>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                {[
                  "资源中心入口：界面主体已完成，暂未在正式版开放",
                  "联机：陶瓦联机已实装，以太联机还是占位",
                  "微软正版与 Koring 账号的界面入口",
                  "整合包安装与导出、模组依赖检查",
                  "macOS 签名与公证、Windows 正式证书",
                  "界面文案多语言外置（目前可选简体中文 / English）",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#c15f3c] dark:bg-[#e08a63]" />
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
          title={<>准备好开始了吗？</>}
          desc="预览版正在接受测试。下载试试，有问题来社区告诉我们。"
          href="/launcher/download"
          label="下载 Koring Launcher"
        />
      </section>
    </div>
  );
}

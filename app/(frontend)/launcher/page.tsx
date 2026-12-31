import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Plus } from "lucide-react";
import { Reveal, Rise } from "@/components/reveal";
import { BentoCard, CardHead } from "@/components/launcher/bento-card";

/**
 * Koring Launcher 产品页 —— 苹果产品页式编排：
 * 大量留白、居中大标题、浅灰 bento 卡片、单一蓝色强调。
 * 图片只用与功能直接对应的真实界面截图（public/screenshots 原图与
 * public/launcher/crop-* 裁切），无装饰图、无氛围图。
 * 文案只写代码核实过的功能。
 */

const stats = [
  { value: "3", unit: "个平台", note: "Windows / macOS / Linux" },
  { value: "4", unit: "种加载器", note: "Forge / NeoForge / Fabric / Quilt" },
  { value: "20", unit: "条崩溃规则", note: "结论、依据与修复建议" },
  { value: "3", unit: "个下载源", note: "切换立即生效，不用重启" },
];

const steps = [
  {
    title: "下载安装",
    desc: "从下载中心获取对应平台的安装包，首次启动完成语言与协议设置。",
  },
  {
    title: "创建实例",
    desc: "新建实例或导入已有游戏目录，选择版本与加载器，所需文件自动下载补齐。",
  },
  {
    title: "启动游戏",
    desc: "文件核验与补全自动完成。游戏窗口就绪后，启动器默认最小化，行为可设置。",
  },
];

const platforms = [
  {
    name: "Windows",
    pkg: "NSIS 安装程序",
    note: "可自选安装目录，带桌面和开始菜单快捷方式。",
    req: "Windows 10 / 11（x64）",
  },
  {
    name: "macOS",
    pkg: "DMG / ZIP",
    note: "Apple Silicon 与 Intel 两种构建。",
    req: "macOS 13 或更高版本",
  },
  {
    name: "Linux",
    pkg: "AppImage",
    note: "加上可执行权限即可运行。",
    req: "主流 x64 桌面发行版",
  },
];

const faqs = [
  {
    q: "Koring Launcher 是官方启动器吗？",
    a: "不是。它是非官方启动器，与 Mojang Studios、Microsoft 及其中国大陆代理无从属或关联。",
  },
  {
    q: "需要自己装 Java 吗？",
    a: "需要可用的 Java。启动器按 Minecraft 版本自动匹配校验，也可手动指定或扫描本机 Java。",
  },
  {
    q: "支持哪些账号？",
    a: "离线账号、LittleSkin 皮肤站与 Koring 账号（扫码登录），凭据经系统安全存储加密保存在本机。",
  },
  {
    q: "升级会丢配置吗？",
    a: "不会。配置、账号与崩溃日志存于用户数据目录，不在安装目录，升级重装均保留。",
  },
  {
    q: "如何更新启动器？",
    a: "内置自动更新，后台下载并校验完整性后安装；通道可在「设置 → 关于」切换。",
  },
];

function SectionHead({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <Reveal className="text-center">
      <p className="text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6]">{eyebrow}</p>
      <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] md:text-5xl">
        {title}
      </h2>
      {desc && (
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6] md:text-lg">
          {desc}
        </p>
      )}
    </Reveal>
  );
}

export default function LauncherPage() {
  return (
    <div>
      {/* ===== 首屏 ===== */}
      <section className="pb-20 pt-16 text-center md:pb-28 md:pt-24">
        <Rise>
          <p className="text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
            Koring Launcher
          </p>
        </Rise>
        <Rise delay={0.1}>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.8rem,6.5vw,5rem)] leading-[1.08] tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
            启动游戏，
            <br />
            本该简单。
          </h1>
        </Rise>
        <Rise delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6] md:text-xl">
            跨平台 Minecraft 启动器。
            <br />
            实例、账号与更新，一处管理。
          </p>
        </Rise>
        <Rise delay={0.3}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Link
              href="/launcher/download"
              className="inline-flex items-center rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#0077ed]"
            >
              下载
            </Link>
            <a
              href="https://github.com/dream-pep/koring-launcher"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-[15px] text-[#0066cc] hover:underline dark:text-[#2997ff]"
            >
              在 GitHub 上查看
              <ChevronRight className="size-4" />
            </a>
          </div>
          <p className="mt-6 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
            支持 Windows、macOS 与 Linux
          </p>
        </Rise>

        <Rise delay={0.45}>
          <div className="mx-auto mt-16 max-w-5xl md:mt-20">
            <div className="overflow-hidden rounded-[18px] border border-black/10 shadow-[0_30px_80px_-32px_rgba(0,0,0,0.35)] dark:border-white/15">
              <Image
                src="/screenshots/launcher-home.png"
                alt="Koring Launcher 主界面，右侧为通知中心"
                width={1280}
                height={1000}
                priority
                className="h-auto w-full"
              />
            </div>
            <p className="mt-5 text-[13px] text-[#6e6e73] dark:text-[#a1a1a6]">
              Koring Launcher 主界面与通知中心
            </p>
          </div>
        </Rise>

        <Reveal delay={0.1}>
          <dl className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-12 md:mt-24 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.note}>
                <dd className="font-display text-5xl tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {s.value}
                  <span className="ml-1 text-lg text-[#6e6e73] dark:text-[#a1a1a6]">
                    {s.unit}
                  </span>
                </dd>
                <dt className="mt-2.5 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                  {s.note}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ===== 亮点 bento ===== */}
      <section className="py-20 md:py-28">
        <SectionHead eyebrow="亮点" title="处处为启动而设计。" />

        <div className="mt-14 grid gap-4 md:grid-cols-12 md:gap-5">
          {/* 实例隔离：真实实例列表裁切 */}
          <BentoCard className="md:col-span-7">
            <CardHead
              large
              eyebrow="实例隔离"
              title="每个实例，互不干扰。"
              desc="版本、加载器、模组与存档按实例分开，互不干扰。已有版本一键导入。"
            />
            <div className="px-8 pb-8 pt-8 md:px-10 md:pb-10">
              <Image
                src="/launcher/crop-instances.png"
                alt="实例列表：不同版本与加载器的实例各自独立"
                width={1020}
                height={520}
                className="h-auto w-full rounded-[12px] border border-black/5 dark:border-white/10"
              />
              <p className="mt-5 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                Forge、NeoForge、Fabric、Quilt，四种加载器均可建实例。
              </p>
            </div>
          </BentoCard>

          {/* 崩溃分析：真实崩溃报告裁切 */}
          <BentoCard delay={0.08} className="md:col-span-5">
            <CardHead
              eyebrow="崩溃分析"
              title="崩溃原因，一目了然。"
              desc="20 条规则读取崩溃报告与最新日志，给出结论、依据和修复建议。"
            />
            <div className="px-7 pb-7 pt-8 md:px-8 md:pb-8">
              <Image
                src="/launcher/crop-crash.png"
                alt="崩溃分析报告：内存不足的结论、依据与修复建议"
                width={860}
                height={470}
                className="h-auto w-full rounded-[12px] border border-black/5 dark:border-white/10"
              />
            </div>
          </BentoCard>

          {/* 通知中心：真实通知面板裁切 */}
          <BentoCard className="md:col-span-5">
            <div className="grid h-full sm:grid-cols-[1fr_auto]">
              <div className="flex flex-col">
                <CardHead
                  eyebrow="通知中心"
                  title="动态，一处查看。"
                  desc="安装、下载与更新都在通知中心里，不弹窗打扰。左滑即可已读或移除。"
                />
                <p className="px-7 pb-7 pt-6 text-sm leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6] md:px-8 md:pb-8">
                  更新下载的进度，
                  <br />
                  实时显示在卡片上。
                </p>
              </div>
              <div className="px-7 pb-7 sm:py-8 sm:pl-0 sm:pr-8">
                <Image
                  src="/launcher/crop-notification.png"
                  alt="通知中心面板：安装与更新下载的进度卡片"
                  width={460}
                  height={680}
                  className="mx-auto h-auto w-44 rounded-[12px] border border-black/5 sm:w-48 dark:border-white/10"
                />
              </div>
            </div>
          </BentoCard>

          {/* 账号：纯文字排版 */}
          <BentoCard delay={0.08} className="md:col-span-7">
            <CardHead
              large
              eyebrow="账号"
              title="三种账号，加密保存。"
              desc="凭据经系统安全存储加密，保存在本机用户数据目录，界面拿不到明文。"
            />
            <ul className="grid gap-px px-8 pb-8 pt-8 sm:grid-cols-3 md:px-10 md:pb-10">
              {[
                { name: "离线账号", note: "无需注册，直接游玩" },
                { name: "LittleSkin", note: "皮肤站账号登录" },
                { name: "Koring 账号", note: "扫码登录" },
              ].map((a) => (
                <li
                  key={a.name}
                  className="border-t border-black/10 py-5 dark:border-white/15 sm:pr-6"
                >
                  <p className="font-display text-xl tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
                    {a.name}
                  </p>
                  <p className="mt-1.5 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                    {a.note}
                  </p>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* 启动前检查 */}
          <BentoCard className="md:col-span-4">
            <CardHead
              eyebrow="启动前检查"
              title="启动之前，先检查一遍。"
              desc="文件逐项核对，缺失自动补全；Java 按游戏版本自动匹配。"
            />
            <ul className="space-y-2.5 px-7 pb-7 pt-6 text-[15px] text-[#1d1d1f] dark:text-[#f5f5f7] md:px-8 md:pb-8">
              {["文件核验", "缺失补全", "Java 匹配"].map((s) => (
                <li key={s} className="flex items-center gap-2.5">
                  <Check className="size-4 text-[#0066cc] dark:text-[#2997ff]" />
                  {s}
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* 下载源 */}
          <BentoCard delay={0.06} className="md:col-span-4">
            <CardHead
              eyebrow="下载源"
              title="三个下载源，随时切换。"
              desc="BMCLAPI 镜像、Mojang 官方或自定义镜像，切换立即生效。"
            />
            <p className="px-7 pb-7 pt-6 font-display text-6xl tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] md:px-8 md:pb-8">
              3
              <span className="ml-1.5 text-base text-[#6e6e73] dark:text-[#a1a1a6]">
                个源
              </span>
            </p>
          </BentoCard>

          {/* 更新 */}
          <BentoCard delay={0.12} className="md:col-span-4">
            <CardHead
              eyebrow="更新"
              title="更新，在后台完成。"
              desc="下载后先校验完整性，再执行安装。两个通道，按你的节奏来。"
            />
            <ul className="space-y-2.5 px-7 pb-7 pt-6 text-[15px] text-[#1d1d1f] dark:text-[#f5f5f7] md:px-8 md:pb-8">
              <li>
                慢走
                <span className="ml-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                  只收正式版
                </span>
              </li>
              <li>
                跑步
                <span className="ml-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                  提前接收新版本
                </span>
              </li>
            </ul>
          </BentoCard>

          {/* 联机 + 界面 */}
          <BentoCard className="md:col-span-6">
            <CardHead
              eyebrow="陶瓦联机"
              title="和朋友一起玩。"
              desc="集成开源陶瓦联机（Terracotta），创建或加入房间即可联机，组件按需下载。"
            />
            <p className="px-7 pb-7 pt-6 text-sm text-[#6e6e73] dark:text-[#a1a1a6] md:px-8 md:pb-8">
              Powered by Terracotta
            </p>
          </BentoCard>

          <BentoCard delay={0.08} className="md:col-span-6">
            <CardHead
              eyebrow="界面"
              title="界面，随你调整。"
              desc="深浅色主题，背景可换颜色、渐变或自己的壁纸，并调整模糊与透明度。"
            />
            <div className="flex gap-2.5 px-7 pb-7 pt-6 md:px-8 md:pb-8" aria-hidden>
              <span className="size-7 rounded-full bg-[#f5f5f7] ring-1 ring-black/15" />
              <span className="size-7 rounded-full bg-[#d2d2d7] ring-1 ring-black/5" />
              <span className="size-7 rounded-full bg-[#86868b] ring-1 ring-black/5" />
              <span className="size-7 rounded-full bg-[#1d1d1f] ring-1 ring-black/10 dark:ring-white/20" />
            </div>
          </BentoCard>
        </div>
      </section>

      {/* ===== 三步 ===== */}
      <section className="py-20 md:py-28">
        <SectionHead eyebrow="快速开始" title="三步，进入游戏。" />
        <div className="mx-auto mt-16 grid max-w-4xl gap-12 md:grid-cols-3 md:gap-10">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className="text-center md:text-left">
              <p className="font-display text-5xl tracking-tight text-[#d2d2d7] dark:text-[#424245]">
                {i + 1}
              </p>
              <h3 className="mt-5 font-display text-2xl tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
                {s.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6] md:mx-0">
                {s.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 深色段：安全 ===== */}
      <section className="py-4 md:py-8">
        <Reveal>
          <div className="rounded-[28px] bg-black px-7 py-16 text-center text-white md:px-12 md:py-24">
            <p className="text-sm font-medium text-[#a1a1a6]">安全与可靠</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight tracking-tight md:text-5xl">
              看不见的地方，
              <br className="sm:hidden" />
              也认真。
            </h2>
            <div className="mx-auto mt-16 grid max-w-4xl gap-12 text-left md:grid-cols-3 md:gap-10">
              {[
                {
                  title: "凭据加密",
                  desc: "账号凭据经系统安全存储加密后保存在本机，渲染界面拿不到明文。",
                },
                {
                  title: "更新校验",
                  desc: "更新包下载完成后先校验完整性，确认无误再安装，绝不静默执行。",
                },
                {
                  title: "配置不丢",
                  desc: "配置、账号与崩溃日志存于用户数据目录，升级与重装均会保留。",
                },
              ].map((p) => (
                <div key={p.title} className="border-t border-white/20 pt-6">
                  <h3 className="font-display text-xl">{p.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#a1a1a6]">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===== 平台 ===== */}
      <section className="py-20 md:py-28">
        <SectionHead
          eyebrow="下载与安装"
          title="选择你的平台。"
          desc="游玩需可用的 Java，启动器会按 Minecraft 版本自动匹配校验。界面语言为简体中文。"
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3 md:gap-5">
          {platforms.map((p, i) => (
            <BentoCard key={p.name} delay={i * 0.08}>
              <div className="flex h-full flex-col p-7 md:p-8">
                <h3 className="font-display text-2xl tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7]">
                  {p.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
                  {p.pkg}
                </p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                  {p.note}
                </p>
                <p className="mt-6 text-[13px] text-[#6e6e73] dark:text-[#a1a1a6]">
                  {p.req}
                </p>
                <Link
                  href="/launcher/download"
                  className="mt-3 inline-flex items-center gap-0.5 text-[15px] text-[#0066cc] hover:underline dark:text-[#2997ff]"
                >
                  前往下载
                  <ChevronRight className="size-4" />
                </Link>
              </div>
            </BentoCard>
          ))}
        </div>
        <Reveal delay={0.15} className="mt-12 text-center">
          <a
            href="https://www.mcda.cn/projects/koring-launcher"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MCDA 项目：Koring Launcher"
            className="inline-flex rounded-lg transition-opacity hover:opacity-80"
          >
            <Image
              src="/mcda/project.svg"
              alt="MCDA 项目：Koring Launcher"
              width={1711}
              height={388}
              className="h-auto w-40"
            />
          </a>
        </Reveal>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 md:py-28">
        <SectionHead eyebrow="快速问答" title="常见的问题。" />
        <div className="mx-auto mt-14 max-w-3xl">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i * 0.06, 0.3)} y={14}>
              <details className="group border-t border-black/10 py-6 last:border-b dark:border-white/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg text-[#1d1d1f] dark:text-[#f5f5f7] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-4 shrink-0 text-[#6e6e73] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 dark:text-[#a1a1a6]" />
                </summary>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== 底部下载 ===== */}
      <section className="pb-28 pt-4 text-center md:pb-36">
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] md:text-5xl">
            现在就下载
            <br />
            Koring Launcher。
          </h2>
          <p className="mt-5 text-base text-[#6e6e73] dark:text-[#a1a1a6] md:text-lg">
            支持 Windows、macOS 与 Linux。
          </p>
          <Link
            href="/launcher/download"
            className="mt-9 inline-flex items-center rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#0077ed]"
          >
            下载
          </Link>
          <p className="mx-auto mt-14 max-w-xl text-xs leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
            Koring Launcher 是非官方 Minecraft 启动器，与 Mojang Studios、Microsoft
            及其中国大陆代理无从属或关联。
          </p>
        </Reveal>
      </section>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** 玩家页专属入场：图片轻微缩放落定，文字只做短距离上浮。 */
function Settle({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Shot({
  src,
  alt,
  width,
  height,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, ease: EASE }}
      className={className}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full"
      />
    </motion.div>
  );
}

const stats = [
  { value: "3", unit: "个平台", note: "Windows、macOS 与 Linux，同一套体验。" },
  { value: "4", unit: "种加载器", note: "Forge、NeoForge、Fabric 与 Quilt。" },
  { value: "20", unit: "条崩溃规则", note: "常见崩溃逐条比对，给出结论与修复建议。" },
  { value: "3", unit: "个下载源", note: "官方、BMCLAPI 与 MCSLAPI，可随时切换。" },
];

const indexGroups = [
  {
    title: "启动与账户",
    rows: [
      { name: "Koring Launcher", desc: "跨平台 Minecraft 桌面启动器", href: "/launcher" },
      { name: "Koring Account", desc: "一个账户，贯通 Koring 的产品与服务", href: "/account-signup" },
      { name: "下载中心", desc: "获取对应平台的安装包", href: "/launcher/download" },
    ],
  },
  {
    title: "平台与社区",
    rows: [
      { name: "Sanshe Play", desc: "Minecraft 综合性一体化设施平台", href: "https://docs.play.lenjing.work" },
      { name: "Koring Community", desc: "产品动态、使用交流与问题反馈", href: "https://community.koring.space/" },
    ],
  },
];

const resources = [
  { name: "Support 支持中心", desc: "问题与建议、日志上传与账户帮助", href: "/report" },
  { name: "Newsroom", desc: "产品动态与版本消息", href: "/newsroom" },
  { name: "责任与原则", desc: "我们做事的方式", href: "/principles" },
];

export function PlayersPage() {
  return (
    <div>
      {/* 宣言 */}
      <section className="pt-20 md:pt-28">
        <Settle>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">为玩家</p>
          <h1 className="mt-5 font-display text-[clamp(2.9rem,7.5vw,6rem)] font-semibold leading-[1.08]">
            玩得省心，
            <br />
            时间留给游戏。
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            安装、配置、排错，这些事不该占用游玩的时间。
            我们把繁琐留给工具，把简单留给玩家——
            从下载到进入世界，每一步都清楚、可靠。
          </p>
          <Link
            href="/launcher/download"
            className="mt-8 inline-flex items-center gap-1 text-base text-blue-600 hover:underline dark:text-blue-400"
          >
            下载 Koring Launcher
            <ArrowUpRight className="size-4" />
          </Link>
        </Settle>
      </section>

      {/* 整幅界面图 + 图注 */}
      <section className="relative left-1/2 mt-16 w-screen -translate-x-1/2 md:mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <figure>
            <div className="overflow-hidden rounded-xl border border-border/70">
              <Shot
                src="/screenshots/launcher-home.png"
                alt="Koring Launcher 主界面"
                width={1280}
                height={1000}
                priority
              />
            </div>
            <figcaption className="mt-3 text-right text-xs text-muted-foreground">
              Koring Launcher 主界面
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 章节 + 大数字 */}
      <section className="pt-24 md:pt-36">
        <Settle>
          <h2 className="max-w-3xl font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.15]">
            启动之前，
            <br />
            事情已经办妥。
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            新建实例或导入已有目录，选择版本与加载器，文件自动补齐；
            启动前逐项核对版本文件、客户端与依赖库，Java 按版本自动匹配。
            缺什么，补什么——你只需要点下启动。
          </p>
        </Settle>
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Settle key={s.unit} delay={i * 0.1}>
              <p className="font-display text-6xl font-semibold leading-none md:text-7xl">
                {s.value}
                <span className="ml-2 align-baseline text-xl font-medium text-muted-foreground">
                  {s.unit}
                </span>
              </p>
              <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                {s.note}
              </p>
            </Settle>
          ))}
        </div>
      </section>

      {/* 功能大图卡 */}
      <section className="pt-24 md:pt-36">
        <Settle>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.15]">
            为省心而设计。
          </h2>
        </Settle>

        <Settle className="mt-12">
          <article className="overflow-hidden rounded-xl bg-[#f5f5f7] dark:bg-[#1d1d1f]">
            <div className="px-7 pt-10 md:px-12 md:pt-14">
              <p className="text-sm font-medium text-muted-foreground">实例</p>
              <h3 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-snug md:text-4xl">
                每个世界，各就其位。
              </h3>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                版本、模组与配置按实例隔离，互不干扰。
                换一个整合包，不必动另一个存档的设置。
              </p>
            </div>
            <Shot
              src="/launcher/crop-instances.png"
              alt="Koring Launcher 实例列表"
              width={1020}
              height={520}
              className="mx-auto mt-10 max-w-4xl px-7 pb-10 md:px-12"
            />
          </article>
        </Settle>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Settle>
            <article className="flex h-full flex-col overflow-hidden rounded-xl bg-[#f5f5f7] dark:bg-[#1d1d1f]">
              <div className="px-7 pt-10 md:px-10">
                <p className="text-sm font-medium text-muted-foreground">崩溃分析</p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug md:text-3xl">
                  出错，也要讲清楚。
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  崩溃报告给出结论、依据与修复建议。
                  问题出在哪里，一眼便知，不必去论坛里猜。
                </p>
              </div>
              <Shot
                src="/launcher/crop-crash.png"
                alt="Koring Launcher 崩溃分析结果"
                width={860}
                height={470}
                className="mt-auto px-7 pb-8 pt-10 md:px-10"
              />
            </article>
          </Settle>
          <Settle delay={0.12}>
            <article className="flex h-full flex-col overflow-hidden rounded-xl bg-[#f5f5f7] dark:bg-[#1d1d1f]">
              <div className="px-7 pt-10 md:px-10">
                <p className="text-sm font-medium text-muted-foreground">通知中心</p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug md:text-3xl">
                  等待，不必守着。
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  下载与更新在后台进行，任务与通知统一呈现，
                  进度实时可见。更新包先校验完整性再安装，升级不丢配置。
                </p>
              </div>
              <Shot
                src="/launcher/crop-notification.png"
                alt="Koring Launcher 通知中心"
                width={460}
                height={680}
                className="mx-auto mt-auto w-full max-w-[240px] px-7 pb-8 pt-10"
              />
            </article>
          </Settle>
        </div>

        <Settle className="mt-6">
          <div className="grid gap-10 rounded-xl border border-border/70 px-7 py-10 md:grid-cols-3 md:px-12">
            {[
              ["账号", "离线、LittleSkin 与 Koring 账号统一管理，凭据加密保存在本机。"],
              ["联机", "陶瓦联机把开房与加入收进启动器，朋友之间不必再折腾网络设置。"],
              ["界面", "深浅两色，任务、通知与更新都在一处。安静，不打扰。"],
            ].map(([title, desc]) => (
              <div key={title}>
                <h3 className="font-display text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </Settle>
      </section>

      {/* 分类索引 */}
      <section className="pt-24 md:pt-36">
        <Settle>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.15]">
            从这里开始。
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            启动器、账户与平台，各归其类。需要的入口都在下面。
          </p>
        </Settle>
        <div className="mt-12 grid gap-14 md:grid-cols-2">
          {indexGroups.map((group, gi) => (
            <Settle key={group.title} delay={gi * 0.1}>
              <h3 className="font-display text-2xl font-semibold">{group.title}</h3>
              <ul className="mt-5">
                {group.rows.map((row) => (
                  <li key={row.name} className="border-t border-border/70 last:border-b">
                    <a
                      href={row.href}
                      {...(row.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-baseline justify-between gap-6 py-4"
                    >
                      <span>
                        <span className="font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {row.name}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">
                          {row.desc}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </Settle>
          ))}
        </div>
      </section>

      {/* 资源链接 */}
      <section className="pb-28 pt-24 md:pb-36 md:pt-36">
        <Settle>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">其他资源</h2>
          <ul className="mt-8 grid gap-x-14 md:grid-cols-3">
            {resources.map((r) => (
              <li key={r.name} className="border-t border-border/70">
                <Link href={r.href} className="group block py-5">
                  <span className="flex items-center gap-1.5 font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {r.name}
                    <ArrowUpRight className="size-4 text-muted-foreground" />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {r.desc}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-16 max-w-xl text-lg leading-relaxed text-muted-foreground">
            我们先是玩家，然后才是开发者。
            工具好不好用，自己先用过——剩下的时间，留给游戏。
          </p>
        </Settle>
      </section>
    </div>
  );
}

"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** 创作者页专属入场：行从左侧滑入，像工作台上逐行落下的清单。 */
function Row({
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
      initial={reduce ? false : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const toc = [
  { id: "tools", no: "01", label: "工具清单" },
  { id: "workflow", no: "02", label: "工作流程" },
  { id: "provenance", no: "03", label: "出处与名录" },
  { id: "support", no: "04", label: "支持与联系" },
];

const tools = [
  {
    name: "SkinEditer",
    full: "Koring SkinEditer · 科灵绘皮",
    type: "创作工具",
    stack: "Tauri",
    desc: "Minecraft 皮肤编辑器，为角色描一副新面孔。画布、图层与预览在一处完成。",
    href: "/projects#koring-skinediter",
  },
  {
    name: "ServerFox",
    full: "ServerFox",
    type: "服务器工具",
    stack: "—",
    desc: "面向 Minecraft 服务器的工具，服务于开服与运营的日常。",
    href: "/projects",
  },
  {
    name: "Pantoray UI",
    full: "Koring Pantoray UI · 科灵潘途锐界面库",
    type: "开发工具",
    stack: "Next.js",
    desc: "UI 组件库，与启动器和平台同属一个生态，界面语言保持一致。",
    href: "/projects#koring-pantoray-ui",
  },
];

const workflow = [
  {
    title: "做出来",
    desc: "皮肤、服务器工具、界面组件——先有趁手的工具，想法才落得了地。我们把自己创作时缺的东西，做成所有人都能用的工具。",
  },
  {
    title: "写清出处",
    desc: "作品归谁，从一开始就写清楚。名录收录只有两条路：开发者本人上传，或联盟收录后由本人认领。防的是冒名盗运，护的是创作者的名字。",
  },
  {
    title: "被看见",
    desc: "作品有了明确的出处与归属，才谈得上被发现、被引用、被尊重。社区与平台让认真做内容的人站到台前。",
  },
  {
    title: "获得支持",
    desc: "喜欢一个作品，就支持它的作者。赞助平台与创造力基金服务于同一件事：让创作可以持续，而不是靠热情硬撑。",
  },
];

const support = [
  {
    name: "MChine Space",
    meta: "创作者赞助平台 · 独立运营",
    desc: "喜欢一个作品，就支持它的作者。",
    href: "https://mchine.space",
  },
  {
    name: "Koring Foreign Exchange Fund",
    meta: "科灵创汇基金",
    desc: "100 万 RMB 创造力奖励基金，支持社区创作者。",
    href: "/projects#koring-foreign-exchange-fund",
  },
  {
    name: "Koring Community",
    meta: "社区",
    desc: "产品动态、使用交流与问题反馈。",
    href: "https://community.koring.space/",
  },
  {
    name: "hi@lenjing.email",
    meta: "联系",
    desc: "合作、媒体与项目咨询。",
    href: "mailto:hi@lenjing.email",
  },
];

function SectionHead({ no, title, note }: { no: string; title: string; note: string }) {
  return (
    <Row>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-foreground/80 pb-4 dark:border-foreground/60">
        <span className="font-mono text-sm text-blue-600 dark:text-blue-400">{no}</span>
        <h2 className="font-display text-2xl font-semibold md:text-3xl">{title}</h2>
        <span className="ml-auto font-mono text-xs text-muted-foreground">{note}</span>
      </div>
    </Row>
  );
}

export function CreatorsPage() {
  return (
    <div className="pb-28 pt-14 md:pb-36 md:pt-20">
      {/* 工作台式页眉：路径 + 规格条 */}
      <Row>
        <p className="font-mono text-xs text-muted-foreground">
          KORING TEAM <span className="mx-1">/</span> FOR CREATORS{" "}
          <span className="mx-1">/</span> 工作台
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <h1 className="font-display text-[clamp(2.4rem,5.5vw,4.2rem)] font-semibold leading-[1.12] lg:col-span-7">
            把作品做出来，
            <br />
            也让它被看见。
          </h1>
          <div className="lg:col-span-5 lg:pt-3">
            <p className="leading-relaxed text-muted-foreground">
              创作不只需要灵感，还需要工具、出处与支持。
              我们围绕创作者做的事，都摆在这张工作台上：
              工具清单、工作流程、名录机制与支持渠道，逐项可查。
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-border/70 pt-4 font-mono text-xs">
              {[
                ["工具", "3 件"],
                ["名录", "MCDA 成员"],
                ["基金", "100 万 RMB"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="mt-1 text-sm text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Row>

      <Row className="mt-12" delay={0.1}>
        <figure>
          <div className="overflow-hidden rounded-lg border border-border/70">
            <Image
              src="/images/for-creators.webp"
              alt="抽象几何结构层层搭建的编辑插画"
              width={2048}
              height={1152}
              priority
              className="h-auto w-full dark:brightness-90"
            />
          </div>
          <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
            FIG. 01 — 搭建。工具、出处与支持，缺一不可。
          </figcaption>
        </figure>
      </Row>

      {/* 左粘性目录 + 右长内容 */}
      <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-3">
          <nav className="lg:sticky lg:top-28" aria-label="本页目录">
            <p className="font-mono text-xs text-muted-foreground">目录 / INDEX</p>
            <ul className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible">
              {toc.map((item) => (
                <li key={item.id} className="shrink-0 lg:border-t lg:border-border/70 lg:last:border-b">
                  <a
                    href={`#${item.id}`}
                    className="flex items-baseline gap-3 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-foreground/40 lg:rounded-none lg:border-0 lg:px-0 lg:py-3.5"
                  >
                    <span className="font-mono text-xs text-blue-600 dark:text-blue-400">
                      {item.no}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 hidden max-w-[13rem] text-sm leading-relaxed text-muted-foreground lg:block">
              成员来自 Minecraft 玩家与开发者社区。
              我们先是创作者，然后才是工具的作者。
            </p>
          </nav>
        </aside>

        <div className="min-w-0 lg:col-span-9">
          {/* 01 工具清单：规格表 */}
          <section id="tools" className="scroll-mt-28">
            <SectionHead no="01" title="工具清单" note="TOOLS / 3 ITEMS" />
            <div className="hidden grid-cols-12 gap-4 border-b border-border/70 py-3 font-mono text-xs text-muted-foreground md:grid">
              <span className="col-span-4">名称</span>
              <span className="col-span-2">类别</span>
              <span className="col-span-2">技术</span>
              <span className="col-span-4">说明</span>
            </div>
            {tools.map((tool, i) => (
              <Row key={tool.name} delay={i * 0.08}>
                <a
                  href={tool.href}
                  className="group grid gap-2 border-b border-border/70 py-6 transition-colors hover:bg-muted/40 md:grid-cols-12 md:gap-4 md:px-2"
                >
                  <span className="md:col-span-4">
                    <span className="flex items-center gap-1.5 font-display text-xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {tool.name}
                      <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">{tool.full}</span>
                  </span>
                  <span className="text-sm text-muted-foreground md:col-span-2 md:pt-1">
                    {tool.type}
                  </span>
                  <span className="font-mono text-sm text-muted-foreground md:col-span-2 md:pt-1">
                    {tool.stack}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground md:col-span-4 md:pt-1">
                    {tool.desc}
                  </span>
                </a>
              </Row>
            ))}
          </section>

          {/* 02 工作流程：轨道编号 */}
          <section id="workflow" className="mt-24 scroll-mt-28">
            <SectionHead no="02" title="工作流程" note="WORKFLOW / 4 STEPS" />
            <ol className="relative ml-2 mt-4 border-l border-border/80">
              {workflow.map((step, i) => (
                <li key={step.title} className="relative pb-12 pl-10 last:pb-2 md:pl-14">
                  <span className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-blue-600 bg-background dark:border-blue-400" />
                  <Row delay={i * 0.06}>
                    <p className="font-mono text-xs text-muted-foreground">
                      STEP {String(i + 1).padStart(2, "0")} / 04
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">{step.title}</h3>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </Row>
                </li>
              ))}
            </ol>
          </section>

          {/* 03 出处与名录：规格框 */}
          <section id="provenance" className="mt-24 scroll-mt-28">
            <SectionHead no="03" title="出处与名录" note="MCDA / MEMBER" />
            <Row className="mt-8">
              <div className="rounded-lg border border-border">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border/70 px-6 py-5 md:px-8">
                  <h3 className="font-display text-xl font-semibold">
                    MCDA · Minecraft 中国开发者联盟
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    身份：组织成员（非执行机构）
                  </span>
                </div>
                <div className="grid md:grid-cols-2">
                  <div className="border-b border-border/70 px-6 py-6 md:border-b-0 md:border-r md:px-8">
                    <p className="font-mono text-xs text-blue-600 dark:text-blue-400">路线 A</p>
                    <h4 className="mt-2 font-display text-lg font-semibold">本人上传</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      开发者亲自把作品收录进名录，出处从第一天起就明确。
                    </p>
                  </div>
                  <div className="px-6 py-6 md:px-8">
                    <p className="font-mono text-xs text-blue-600 dark:text-blue-400">路线 B</p>
                    <h4 className="mt-2 font-display text-lg font-semibold">事后认领</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      联盟先行收录，开发者随后认领。谁的作品，写得清清楚楚。
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 px-6 py-5 md:px-8">
                  <p className="text-sm text-muted-foreground">
                    来源机制防的是冒名盗运。我们作为成员参与其中。
                  </p>
                  <a
                    href="https://www.mcda.cn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline dark:text-blue-400"
                  >
                    访问名录 mcda.cn
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </Row>
          </section>

          {/* 04 支持与联系 */}
          <section id="support" className="mt-24 scroll-mt-28">
            <SectionHead no="04" title="支持与联系" note="SUPPORT / 4 ENTRIES" />
            {support.map((item, i) => (
              <Row key={item.name} delay={i * 0.06}>
                <a
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-border/70 py-5 md:px-2"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 font-display text-lg font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {item.name}
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{item.desc}</span>
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{item.meta}</span>
                </a>
              </Row>
            ))}
            <Row className="mt-12">
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                作品的归属清楚，支持的路径畅通，
                创作才不是一个人的事。
              </p>
            </Row>
          </section>
        </div>
      </div>
    </div>
  );
}

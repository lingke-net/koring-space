import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";
import { DarkCta, Eyebrow } from "@/components/showcase";
import { AbstractArt } from "@/components/abstract-art";

export const metadata: Metadata = {
  title: "为创作者 — Koring Team",
  description:
    "我们围绕创作者做了什么：支持作品出处，为创作给支持，为创作做工具。MCDA、创汇基金与 MChine Space。",
};

/**
 * 「为创作者」—— 与首页完全同一套版式语言（anthropic 编排）：
 * 非对称首屏宣言 → 全幅深色带 → 带元数据的卡片网格 →
 * 宣言 + 索引列表 → 编号原则 → 联系 CTA。
 * 内容定位：介绍我们围绕创作者做了什么，而非功能清单。
 */
const efforts = [
  {
    name: "支持作品出处",
    label: "MCDA 开发者名录（我们是成员）",
    category: "名录",
    desc: "MCDA 名录收录第三方国际版资源，开发者本人上传或事后认领。我们作为成员参与其中。",
    href: "https://www.mcda.cn",
    cta: "访问名录",
  },
  {
    name: "防冒名盗运",
    label: "来源机制",
    category: "机制",
    desc: "收录只有两条路：本人上传，或事后认领。谁的作品，写得清清楚楚。",
    href: "https://www.mcda.cn",
    cta: "了解 MCDA",
  },
  {
    name: "为创作给支持",
    label: "科灵创汇基金",
    category: "支持",
    desc: "100 万 RMB 创造力奖励基金，支持社区创作者，让创作可以持续。",
    href: "/projects#koring-foreign-exchange-fund",
    cta: "查看项目",
  },
  {
    name: "让支持有着落",
    label: "MChine Space",
    category: "平台",
    desc: "Minecraft 创作者赞助平台，独立运营。喜欢一个作品，就支持它的作者。",
    href: "https://mchine.space",
    cta: "访问平台",
  },
  {
    name: "为创作做工具",
    label: "科灵绘皮 SkinEditer",
    category: "工具",
    desc: "基于 Tauri 的 Minecraft 皮肤编辑器，为角色描一副新面孔。",
    href: "/projects#koring-skinediter",
    cta: "查看项目",
  },
  {
    name: "为开发备组件",
    label: "Pantoray UI 界面库",
    category: "开发",
    desc: "基于 Next.js 的 UI 组件库，与启动器和平台同属一个生态。",
    href: "/projects#koring-pantoray-ui",
    cta: "查看项目",
  },
];

const index = [
  {
    name: "MCDA",
    desc: "Minecraft 中国开发者联盟，Koring Team 为组织成员",
    tag: "开发者联盟",
    href: "https://www.mcda.cn",
  },
  {
    name: "MChine Space",
    desc: "Minecraft 创作者赞助平台，独立运营",
    tag: "创作者平台",
    href: "https://mchine.space",
  },
  {
    name: "Koring Community",
    desc: "产品动态、使用交流与问题反馈",
    tag: "社区",
    href: "https://community.koring.space/",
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
    title: "出处明确",
    desc: "作品归谁，从一开始就写清楚。来源机制防的是冒名盗运，护的是创作者的名字。",
  },
  {
    title: "支持实在",
    desc: "基金与赞助平台服务于同一件事：让认真做内容的人获得支持，让创作可以持续。",
  },
  {
    title: "与社区共建",
    desc: "成员来自 Minecraft 玩家与开发者社区，产品动态与服务状态公开，问题在社区里直接沟通。",
  },
];

export default function ForCreatorsPage() {
  return (
    <div>
      {/* ===== 首屏：非对称宣言（与首页同构） ===== */}
      <section className="pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.12] tracking-tight">
              <WordReveal text="让好作品" delay={0.1} />
              <br />
              <WordReveal text="被看见。" delay={0.3} />
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-14">
            <Rise delay={0.6}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                模组、皮肤、服务器、内容——每一份认真做出来的作品，
                都值得有明确的出处、稳定的支持，
                和抵达玩家的路。
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                我们围绕创作者所做的一切，
                都是为了让这三件事成立。
              </p>
            </Rise>
            <Rise delay={0.78}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://www.mcda.cn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
                >
                  前往 MCDA 名录
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
            <AbstractArt variant="arcs" />
          </div>
        </Reveal>
      </section>

      {/* ===== 全幅深色带（与首页同构） ===== */}
      <section className="relative left-1/2 w-screen -translate-x-1/2 bg-neutral-950 text-neutral-50 dark:bg-neutral-900">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 md:py-32">
          <Reveal>
            <p className="text-sm font-medium text-neutral-400">我们为创作者做的事</p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1.1] tracking-tight">
              谁的作品，写得清清楚楚。
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">
              MCDA 名录以来源机制收录作品：本人上传，或事后认领。
              我们是 MCDA 的成员，认同并参与这件事。
            </p>
            <a
              href="https://www.mcda.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-neutral-50 px-7 py-3.5 text-sm text-neutral-950 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              访问 mcda.cn
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ===== 努力：带元数据的三列卡片（与首页项目网格同构） ===== */}
      <section className="py-20 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>我们为创作者做的事</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                围绕创作者，我们做了这些
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              名录、支持与工具。各项目独立运营，
              共同服务于 Minecraft 创作者。
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {efforts.map((p, i) => {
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
                {p.href ? (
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

      {/* ===== 宣言 + 索引列表（与首页同构） ===== */}
      <section className="border-t border-border/70 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Eyebrow>我们的立场</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-snug tracking-tight md:text-[2.6rem] md:leading-[1.2]">
              降低创作的门槛，
              <br />
              让好作品被看见。
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Koring Team 是 MCDA（Minecraft 中国开发者联盟）组织成员，
              成员来自 Minecraft 玩家与开发者社区。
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
          title={<>与 Koring Team 联系</>}
          desc="合作、媒体与项目咨询，欢迎来信。"
          href="mailto:hi@lenjing.email"
          label="hi@lenjing.email"
        />
      </section>
    </div>
  );
}

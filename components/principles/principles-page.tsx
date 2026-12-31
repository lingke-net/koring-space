"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** 与玩家页同族的入场：文字短距离上浮，图片轻微缩放落定。 */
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

const principles = [
  {
    title: "站在用户角度",
    body: [
      "做每一个决定之前，先站在使用它的人那边想一遍：这一步是否清楚，代价由谁承担，出了问题找谁。工具的职责是把繁琐留给自己，把简单留给用户。",
      "站在用户角度，不是一句姿态。功能取舍、默认设置与文案措辞，都以使用者的实际处境为准，而不是以我们的方便为准。",
    ],
  },
  {
    title: "明辨是非",
    body: [
      "对的就坚持，错的就改，不含糊。不夸大，不编造：用户数量、性能数据与合作关系，只写经得起核对的内容；做不到的事，明确说做不到。",
      "涉及他人作品与署名时，分清归属、尊重规则。我们是 MCDA（Minecraft 中国开发者联盟）的成员，与社区协作时尊重各自的规则与署名。",
    ],
  },
  {
    title: "隐私保护",
    body: [
      "用户的数据属于用户。我们不收集非必要信息，不以收集数据为目的做产品；确需处理的数据，以隐私条款为准，写在明处。",
      "账号凭据加密保存在本机。能留在用户设备上的，就不送到服务器；能不问的，就不问。",
    ],
  },
  {
    title: "公开与责任",
    body: [
      "我们为所有公开信息承担责任。产品动态、服务状态与守则文件公开可查；发布即承诺，说明准确、行为稳定、问题有人回应。",
      "出错时先说明影响与处理，再谈原因；修复后留下记录。协议与条款变更时注明日期，重大变更显著提示。",
    ],
  },
  {
    title: "与社区共建",
    body: [
      "成员来自 Minecraft 玩家与开发者社区。反馈是产品的一部分：认真读，逐条回应，采纳与否都给出理由。",
      "我们是生态的参与者，不是旁观者。与玩家、开发者和社区一起，把工具做得更好，也让认真做内容的人获得支持。",
    ],
  },
];

const commitments = [
  "站在用户角度，思考我们的所作所为",
  "明辨是非，对的坚持，错的就改",
  "不收集非必要信息，能留在本机的不送上服务器",
  "为所有公开信息承担责任，只写经得起核对的内容",
  "与社区共同建造，反馈逐条回应并给出理由",
  "测试版本明确标注风险，参与规则写在协议里",
  "出错先说明影响与处理，修复后留下记录",
  "守则变更注明日期，重大变更显著提示",
];

const documents = [
  { name: "用户协议", note: "使用 Koring 产品的基本规则", href: "/terms" },
  { name: "隐私条款", note: "数据如何处理，以此为准", href: "/privacy" },
  {
    name: "Beta 测试协议",
    note: "测试版本的参与规则与风险",
    href: "/beta-agreement",
  },
  {
    name: "服务状态",
    note: "产品动态与服务可用情况",
    href: "https://status.koring.space",
    external: true,
  },
  { name: "Support", note: "问题反馈与支持入口", href: "/report" },
];

function PrincipleCard({
  index,
  title,
  body,
  wide = false,
}: {
  index: number;
  title: string;
  body: string[];
  wide?: boolean;
}) {
  return (
    <article className="h-full overflow-hidden rounded-xl bg-[#f5f5f7] dark:bg-[#1d1d1f]">
      <div className="px-7 py-10 md:px-10 md:py-12">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          原则 {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold leading-snug md:text-3xl">
          {title}
        </h3>
        <div
          className={`mt-4 grid gap-4 leading-relaxed text-muted-foreground ${
            wide ? "md:grid-cols-2 md:gap-10" : ""
          }`}
        >
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

export function PrinciplesPage() {
  const reduce = useReducedMotion();
  return (
    <div className="pb-28 md:pb-36">
      {/* 宣言 */}
      <section className="pt-20 md:pt-28">
        <Settle>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            守则
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.9rem,7.5vw,6rem)] font-semibold leading-[1.08]">
            责任写在明处，
            <br />
            原则落在取舍里。
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Koring Team 为玩家与创作者构建工具。
            这页写下我们做事的五条原则——不是口号，
            而是每一次取舍时的依据。
          </p>
        </Settle>
      </section>

      {/* 整幅配图 + 图注 */}
      <section className="relative left-1/2 mt-16 w-screen -translate-x-1/2 md:mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <figure>
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, ease: EASE }}
              className="overflow-hidden rounded-xl border border-border/70"
            >
              <Image
                src="/images/principles.webp"
                alt="抽象几何形体在水平基准线上精确平衡的编辑插画"
                width={2048}
                height={1152}
                priority
                className="h-auto w-full dark:brightness-90"
              />
            </motion.div>
            <figcaption className="mt-3 text-right text-xs text-muted-foreground">
              平衡不是静止，是每一次取舍都回到基准线。
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 五条原则：浅灰卡片 */}
      <section className="pt-24 md:pt-36">
        <Settle>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.15]">
            五条原则。
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            站在用户角度、明辨是非、隐私保护、公开与责任、与社区共建。
            顺序即是取舍的顺序。
          </p>
        </Settle>

        <Settle className="mt-12">
          <PrincipleCard index={0} {...principles[0]} wide />
        </Settle>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {principles.slice(1).map((principle, i) => (
            <Settle key={principle.title} delay={(i % 2) * 0.12}>
              <PrincipleCard index={i + 1} {...principle} />
            </Settle>
          ))}
        </div>
      </section>

      {/* 承诺清单 */}
      <section className="pt-24 md:pt-36">
        <Settle>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.15]">
            承诺清单。
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            五条原则落到日常，就是下面这些可以逐项核对的事。
          </p>
        </Settle>
        <ul className="mt-12 border-t border-border/70">
          {commitments.map((item, i) => (
            <motion.li
              key={item}
              className="flex items-baseline gap-5 border-b border-border/70 py-5"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
            >
              <span className="font-mono text-xs text-blue-600 dark:text-blue-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[1.05rem] font-medium">{item}</span>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* 守则文件索引 */}
      <section className="pt-24 md:pt-36">
        <Settle>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.15]">
            守则文件。
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            本页与下列文件共同构成我们的守则。
          </p>
        </Settle>
        <div className="mt-12 border-t border-border/70">
          {documents.map((doc, i) => {
            const row = (
              <>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-display text-xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {doc.name}
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {doc.note}
                  </span>
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {doc.external ? "外部" : "站内"}
                </span>
              </>
            );
            const className =
              "group flex items-baseline gap-6 border-b border-border/70 py-6 transition-colors hover:bg-muted/40 md:px-2";
            return (
              <motion.div
                key={doc.name}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
              >
                {doc.external ? (
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {row}
                  </a>
                ) : (
                  <Link href={doc.href} className={className}>
                    {row}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
        <Settle className="mt-16">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            原则的意义，不在写下它的那一天，
            而在每一次取舍时，仍然照它做。
          </p>
        </Settle>
      </section>
    </div>
  );
}

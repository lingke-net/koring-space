"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 原则页专属动画：章节分隔线从左向右展开，
 * 序号与标题随之逐章显现，像一份报告逐页翻开。
 */
function Chapter({
  no,
  title,
  body,
  flip,
}: {
  no: string;
  title: string;
  body: string[];
  flip?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative py-14 md:py-20">
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-foreground/70 dark:bg-foreground/50"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <div
        className={`grid gap-8 md:grid-cols-12 md:gap-10 ${
          flip ? "md:[direction:rtl]" : ""
        }`}
      >
        <motion.div
          className="md:col-span-3 md:[direction:ltr]"
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className="font-mono text-sm text-blue-600 dark:text-blue-400">
            原则 {no} / 05
          </span>
          <span
            aria-hidden
            className="mt-2 block font-display text-[6rem] font-semibold leading-none text-foreground/10 dark:text-foreground/15 md:text-[8rem]"
          >
            {no}
          </span>
        </motion.div>
        <motion.div
          className="md:col-span-9 md:[direction:ltr]"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
        >
          <h2 className="font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.15]">
            {title}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-10">
            {body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[1.05rem] leading-[1.9] text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const principles = [
  {
    no: "01",
    title: "对玩家负责",
    body: [
      "工具的职责是把繁琐留给自己，把简单留给玩家。启动游戏、管理实例、维护账号，每一步都应当清楚、可靠、可预期。",
      "玩家的账号凭据与游戏数据属于玩家。凭据加密保存在本机，数据处理以隐私条款为准；我们不以收集数据为目的做产品。",
    ],
  },
  {
    no: "02",
    title: "对创作者负责",
    body: [
      "创作者的作品应当有明确的出处。我们是 MCDA（Minecraft 中国开发者联盟）的成员。",
      "平台与基金服务于同一件事：让认真做内容的人获得支持，让好作品抵达更多玩家。支持的规则与结果应当公开、可查。",
    ],
  },
  {
    no: "03",
    title: "把产品当正式产品做",
    body: [
      "发布即承诺。功能以正式产品的标准交付：说明准确、行为稳定、问题有人回应。测试版本明确标注风险，参与规则写在 Beta 测试协议里。",
      "不夸大，不编造。用户数量、性能数据与合作关系，只写经得起核对的内容；做不到的事，明确说做不到。",
    ],
  },
  {
    no: "04",
    title: "公开与可问责",
    body: [
      "产品动态与服务状态公开，问题在社区里直接沟通。出错时先说明影响与处理，再谈原因；修复后留下记录。",
      "协议与条款写在明处：用户协议、隐私条款与本页共同构成我们的守则。变更时注明日期，重大变更显著提示。",
    ],
  },
  {
    no: "05",
    title: "与社区共建",
    body: [
      "成员来自 Minecraft 玩家与开发者社区。反馈是产品的一部分：认真读，逐条回应，采纳与否都给出理由。",
      "我们是生态的参与者，不是旁观者。与联盟、开发者和玩家社区协作时，尊重各自的规则与署名。",
    ],
  },
];

const commitments = [
  "账号凭据加密保存在本机",
  "不以收集数据为目的做产品",
  "测试版本明确标注风险",
  "不夸大，不编造，只写经得起核对的内容",
  "出错先说明影响与处理，修复后留下记录",
  "守则变更注明日期，重大变更显著提示",
  "反馈逐条回应，采纳与否都给出理由",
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

export function PrinciplesPage() {
  const reduce = useReducedMotion();
  return (
    <div className="pb-28 pt-14 md:pb-36 md:pt-20">
      {/* 宣言开场 */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          守则
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.9rem,7.5vw,6rem)] font-semibold leading-[1.08]">
          责任写在明处，
          <br />
          原则落在取舍里。
        </h1>
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <p className="text-lg leading-[1.9] text-muted-foreground md:col-span-7">
            Koring Team 为玩家与创作者构建工具。
            这页写下我们对谁负责、按什么原则做事——
            不是口号，而是我们做取舍时的依据。
          </p>
          <p className="font-mono text-xs leading-relaxed text-muted-foreground md:col-span-5 md:pt-2 md:text-right">
            五条原则 · 一份承诺清单
            <br />
            守则文件索引附于页末
          </p>
        </div>
      </motion.div>

      {/* 整幅配图 + 图注 */}
      <motion.figure
        className="mt-16"
        initial={reduce ? false : { opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1, ease: EASE }}
      >
        <div className="overflow-hidden rounded-xl border border-border/70">
          <Image
            src="/images/principles.webp"
            alt="抽象几何形体在水平基准线上精确平衡的编辑插画"
            width={2048}
            height={1152}
            priority
            className="h-auto w-full dark:brightness-90"
          />
        </div>
        <figcaption className="mt-3 text-right text-xs text-muted-foreground">
          平衡不是静止，是每一次取舍都回到基准线。
        </figcaption>
      </motion.figure>

      {/* 五条原则：编号大章节，左右交错 */}
      <div className="mt-10">
        {principles.map((principle, i) => (
          <Chapter key={principle.no} {...principle} flip={i % 2 === 1} />
        ))}
      </div>

      {/* 承诺清单 */}
      <section className="border-t border-foreground/70 pt-14 dark:border-foreground/50 md:pt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2 className="font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.15]">
            承诺清单
          </h2>
          <p className="mt-4 max-w-2xl leading-[1.9] text-muted-foreground">
            五条原则落到日常，就是下面这些可以逐项核对的事。
          </p>
        </motion.div>
        <ul className="mt-10">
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
      <section className="mt-24 md:mt-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2 className="font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.15]">
            守则文件
          </h2>
          <p className="mt-4 max-w-2xl leading-[1.9] text-muted-foreground">
            本页与下列文件共同构成我们的守则。变更时注明日期，重大变更显著提示。
          </p>
        </motion.div>
        <div className="mt-10 border-t border-border/70">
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
        <p className="mt-16 max-w-xl text-lg leading-[1.9] text-muted-foreground">
          原则的意义，不在写下它的那一天，
          而在每一次取舍时，仍然照它做。
        </p>
      </section>
    </div>
  );
}

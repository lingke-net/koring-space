import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Rise, WordReveal } from "@/components/reveal";
import { DarkCta, Eyebrow } from "@/components/showcase";
import { ProjectCardGrid } from "@/components/project-card";
import { EditorialImage } from "@/components/editorial-image";

export const metadata: Metadata = {
  title: "项目 — Koring Team",
  description:
    "Koring Team 的全部项目：启动器、账户、服务器与创作工具，以及平台与创作者支持。",
};

/**
 * 「项目」—— 全部项目一览，产品列表式排版：
 * 非对称首屏 → 分组大字行列表（编号 / 分类元数据 / 大字名 / 简述 / 入口）。
 * 数据取自首页与站内已有介绍，不编造；MCDA 为成员参与，单独成组不冒充自有项目。
 */
type Project = {
  name: string;
  label: string;
  category: string;
  desc: string;
  href: string;
  cta: string;
};

const groups: { title: string; intro: string; projects: Project[] }[] = [
  {
    title: "产品与工具",
    intro: "直接面向玩家与创作者的工具。",
    projects: [
      {
        name: "Koring Launcher",
        label: "科灵启动器",
        category: "桌面工具",
        desc: "跨平台 Minecraft 桌面启动器，支持 Windows、macOS 与 Linux。版本、模组与账户统一管理。",
        href: "/launcher",
        cta: "查看产品",
      },
      {
        name: "Koring Account",
        label: "科灵账户",
        category: "账户服务",
        desc: "创建与管理 Koring Account，一个账户贯通 Koring 的产品与服务。",
        href: "/account-signup",
        cta: "注册 Account",
      },
      {
        name: "ServerFox",
        label: "服务器工具",
        category: "服务器工具",
        desc: "面向 Minecraft 服务器的工具。",
        href: "",
        cta: "",
      },
      {
        name: "Koring SkinEditer",
        label: "科灵绘皮",
        category: "创作工具",
        desc: "基于 Tauri 的 Minecraft 皮肤编辑器，为角色描一副新面孔。",
        href: "/for-creators",
        cta: "查看介绍",
      },
      {
        name: "Koring Pantoray UI",
        label: "科灵潘途锐界面库",
        category: "开发工具",
        desc: "基于 Next.js 的 UI 组件库，与启动器和平台同属一个生态。",
        href: "",
        cta: "",
      },
    ],
  },
  {
    title: "平台与支持",
    intro: "设施、赞助与基金，让游玩和创作可以持续。",
    projects: [
      {
        name: "Koring Sanshe Play",
        label: "科灵散射",
        category: "平台服务",
        desc: "Minecraft 综合性一体化设施平台。",
        href: "https://docs.play.lenjing.work",
        cta: "访问项目",
      },
      {
        name: "MChine Space",
        label: "木柴.空间",
        category: "创作者平台",
        desc: "Minecraft 创作者赞助平台，独立运营。喜欢一个作品，就支持它的作者。",
        href: "https://mchine.space",
        cta: "访问项目",
      },
      {
        name: "Koring Foreign Exchange Fund",
        label: "科灵创汇基金",
        category: "创作者支持",
        desc: "100 万 RMB 创造力奖励基金，支持社区创作者。",
        href: "",
        cta: "",
      },
    ],
  },
  {
    title: "参与",
    intro: "我们作为成员参与的联盟与名录。",
    projects: [
      {
        name: "MCDA",
        label: "Minecraft 中国开发者联盟",
        category: "开发者联盟",
        desc: "第三方国际版资源名录：开发者本人上传，或联盟收录后由开发者认领。Koring Team 为组织成员。",
        href: "https://www.mcda.cn",
        cta: "访问名录",
      },
    ],
  },
];

export default function ProjectsPage() {
  let counter = 0;
  return (
    <div>
      {/* ===== 首屏：非对称宣言（与首页同构） ===== */}
      <section className="pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Rise>
              <Eyebrow>项目</Eyebrow>
            </Rise>
            <h1 className="mt-7 font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-semibold leading-[1.12] tracking-tight">
              <WordReveal text="我们在做的" delay={0.1} />
              <br />
              <WordReveal text="全部项目。" delay={0.3} />
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-14">
            <Rise delay={0.55}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                工具、平台与创作者支持。各项目独立运营，
                共同服务于同一件事：降低游玩与创作的门槛。
              </p>
            </Rise>
            <Rise delay={0.7}>
              <Link
                href="/launcher"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
              >
                试试 Launcher
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Rise>
          </div>
        </div>
        <Reveal>
          <EditorialImage
            src="/images/projects-hero.webp"
            alt="抽象几何模块由细线连接成网络的编辑插画"
            priority
            className="mx-auto mt-16 max-w-5xl"
          />
        </Reveal>
      </section>

      {/* ===== 分组项目列表：大字行 ===== */}
      {groups.map((g) => (
        <section key={g.title} className="py-10 md:py-14">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 px-2 sm:px-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {g.title}
              </h2>
              <p className="text-sm text-muted-foreground">{g.intro}</p>
            </div>
          </Reveal>
          <ProjectCardGrid
            className="mt-8"
            startIndex={counter}
            items={g.projects.map((p) => ({ ...p, id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }))}
          />
          <span className="hidden">{(counter += g.projects.length)}</span>
        </section>
      ))}

      {/* ===== 联系 ===== */}
      <section className="pb-24 pt-16 md:pb-32">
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

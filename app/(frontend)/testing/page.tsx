import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getReportSession } from "@/lib/report-auth";
import { TestingReveal, TestingRise } from "@/components/testing/testing-motion";
import {
  PHASE_LABELS,
  TESTING_TYPE_LABELS,
  formatDateTime,
  getPublishedTestingProjects,
  testingPhase,
} from "@/lib/testing";
import type { TestingProject } from "@/payload-types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Testing - Koring Team",
  description: "Koring Team 的产品测试项目：报名、邀请与公开测试。",
};

function HeaderImage({ project }: { project: TestingProject }) {
  const image =
    project.headerImage && typeof project.headerImage === "object"
      ? project.headerImage
      : null;
  if (image?.url) {
    return (
      <Image
        src={image.url}
        alt={image.alt || project.title}
        width={image.width ?? 1600}
        height={image.height ?? 900}
        className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
    );
  }
  return (
    <div className="flex aspect-[16/9] w-full items-center justify-center bg-muted" aria-hidden>
      <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
        {project.product}
      </span>
    </div>
  );
}

export default async function TestingPage() {
  const [projects, session] = await Promise.all([
    getPublishedTestingProjects(),
    getReportSession(),
  ]);

  return (
    <div className="pb-28 pt-12 md:pb-36 md:pt-16">
      <TestingRise>
      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">我们</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.08]">
            Testing
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            新功能先在这里与真实使用相遇。报名、邀请与公开测试，都摆在明处。
          </p>
        </div>
        <Link
          href={session ? "/testing/my" : "/api/report/oauth/start?next=/testing/my"}
          className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
        >
          我的报名
        </Link>
      </div>
      </TestingRise>

      {projects.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-border bg-[#f5f5f7] px-6 py-14 text-center dark:bg-[#1d1d1f]">
          <p className="font-display text-xl font-semibold">暂无测试项目</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            新的测试开启时会出现在这里。产品动态见 Newsroom。
          </p>
        </div>
      ) : (
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => {
            const phase = testingPhase(project);
            return (
              <TestingReveal key={project.id} delay={Math.min(index, 5) * 0.07} className="h-full">
              <Link
                href={`/testing/${project.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-border bg-[#f5f5f7] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lg hover:shadow-black/5 dark:bg-[#1d1d1f]"
              >
                <HeaderImage project={project} />
                <div className="px-6 py-6">
                  <p className="font-mono text-xs text-muted-foreground">
                    {project.product} · {TESTING_TYPE_LABELS[project.type] ?? project.type}测试 ·{" "}
                    {PHASE_LABELS[phase]}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {project.title}
                  </h2>
                  {project.summary ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                  ) : null}
                  <p className="mt-4 text-xs text-muted-foreground">
                    {formatDateTime(project.startsAt)} — {formatDateTime(project.endsAt)}
                  </p>
                </div>
              </Link>
              </TestingReveal>
            );
          })}
        </div>
      )}
    </div>
  );
}

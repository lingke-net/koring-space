import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getReportSession } from "@/lib/report-auth";
import { TestingReveal, TestingRise } from "@/components/testing/testing-motion";
import {
  APPLICATION_STATUS_LABELS,
  TESTING_TYPE_LABELS,
  formatDateTime,
  getMyApplications,
} from "@/lib/testing";
import type { TestingProject } from "@/payload-types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "我的报名 - Testing - Koring Team",
};

export default async function MyTestingPage() {
  const session = await getReportSession();
  if (!session) {
    redirect("/api/report/oauth/start?next=/testing/my");
  }

  const applications = await getMyApplications(session.user.sub);

  return (
    <div className="pb-28 pt-12 md:pb-36 md:pt-16">
      <TestingRise>
      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Testing</p>
      <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.12]">
        我的报名
      </h1>
      <p className="mt-4 text-muted-foreground">
        {session.user.name}
        {session.user.email ? ` · ${session.user.email}` : ""}
      </p>
      </TestingRise>

      {applications.length === 0 ? (
        <div className="mt-14 rounded-2xl border border-border bg-[#f5f5f7] px-6 py-14 text-center dark:bg-[#1d1d1f]">
          <p className="font-display text-xl font-semibold">还没有报名记录</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            正在进行的测试项目在 Testing 页面，挑一个感兴趣的参与。
          </p>
          <Link
            href="/testing"
            className="mt-6 inline-block rounded-full bg-blue-600 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
          >
            查看测试项目
          </Link>
        </div>
      ) : (
        <ul className="mt-12 divide-y divide-border/70 border-y border-border/70">
          {applications.map((application, index) => {
            const project =
              application.project && typeof application.project === "object"
                ? (application.project as TestingProject)
                : null;
            return (
              <li key={application.id}>
              <TestingReveal delay={Math.min(index, 6) * 0.06} className="py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  {project ? (
                    <Link
                      href={`/testing/${project.slug}`}
                      className="font-display text-xl font-semibold hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {project.title}
                    </Link>
                  ) : (
                    <span className="font-display text-xl font-semibold">测试项目</span>
                  )}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      application.status === "approved"
                        ? "bg-blue-600 text-white dark:bg-blue-500"
                        : application.status === "rejected"
                          ? "bg-muted text-muted-foreground"
                          : "border border-border text-muted-foreground"
                    }`}
                  >
                    {APPLICATION_STATUS_LABELS[application.status] ?? application.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {project
                    ? `${project.product} · ${TESTING_TYPE_LABELS[project.type] ?? project.type}测试 · `
                    : ""}
                  {application.source === "invite" ? "邀请参与" : "报名参与"} ·{" "}
                  {formatDateTime(application.appliedAt)}
                </p>
                {application.reviewNote ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {application.reviewNote}
                  </p>
                ) : null}
              </TestingReveal>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

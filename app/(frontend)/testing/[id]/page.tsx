import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";

import { TestingSignupForm } from "@/components/testing/signup-form";
import {
  TestingImageSettle,
  TestingReveal,
  TestingRise,
} from "@/components/testing/testing-motion";
import { getReportSession } from "@/lib/report-auth";
import {
  APPLICATION_STATUS_LABELS,
  PHASE_LABELS,
  TESTING_TYPE_LABELS,
  findApplication,
  formatDateTime,
  getTestingProjectBySlug,
  testingPhase,
} from "@/lib/testing";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getTestingProjectBySlug(id);
  return {
    title: project ? `${project.title} - Testing - Koring Team` : "Testing - Koring Team",
    description: project?.summary ?? undefined,
  };
}

export default async function TestingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getTestingProjectBySlug(id);
  if (!project) notFound();

  const session = await getReportSession();
  const phase = testingPhase(project);
  const existing = session
    ? await findApplication(project.id, session.user.sub)
    : null;
  const image =
    project.headerImage && typeof project.headerImage === "object"
      ? project.headerImage
      : null;
  const loginHref = `/api/report/oauth/start?next=${encodeURIComponent(`/testing/${project.slug}`)}`;

  return (
    <div className="pb-28 pt-10 md:pb-36 md:pt-14">
      <TestingRise>
      <Link href="/testing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Testing
      </Link>

      <p className="mt-10 font-mono text-xs text-muted-foreground">
        {project.product} · {TESTING_TYPE_LABELS[project.type] ?? project.type}测试 ·{" "}
        {PHASE_LABELS[phase]}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.12]">
        {project.title}
      </h1>
      {project.summary ? (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      ) : null}
      <p className="mt-5 text-sm text-muted-foreground">
        {formatDateTime(project.startsAt)} — {formatDateTime(project.endsAt)}
      </p>
      </TestingRise>

      {image?.url ? (
        <div className="mt-10 overflow-hidden rounded-2xl border border-border">
          <TestingImageSettle>
          <Image
            src={image.url}
            alt={image.alt || project.title}
            width={image.width ?? 1600}
            height={image.height ?? 900}
            priority
            className="aspect-[16/9] w-full object-cover"
          />
          </TestingImageSettle>
        </div>
      ) : null}

      <TestingReveal className="mt-12">
      <div className="grid gap-12 lg:grid-cols-12">
        <article className="min-w-0 leading-relaxed lg:col-span-7 [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:mb-4 [&_ul]:mb-4">
          <RichText data={project.content} />
        </article>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-[#f5f5f7] px-6 py-7 dark:bg-[#1d1d1f] lg:sticky lg:top-36">
            {existing ? (
              <>
                <h2 className="font-display text-xl font-semibold">你已参与该测试</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  当前状态：
                  {APPLICATION_STATUS_LABELS[existing.status] ?? existing.status}
                  {existing.source === "invite" ? "（邀请）" : ""}
                </p>
                {existing.reviewNote ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {existing.reviewNote}
                  </p>
                ) : null}
                <Link
                  href="/testing/my"
                  className="mt-5 inline-block rounded-full border border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
                >
                  我的报名
                </Link>
              </>
            ) : project.type === "public" ? (
              <>
                <h2 className="font-display text-xl font-semibold">公开测试</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {project.publicInfo || "该测试公开进行，无需报名，按上方介绍参与即可。"}
                </p>
              </>
            ) : project.type === "invite" ? (
              <>
                <h2 className="font-display text-xl font-semibold">邀请制测试</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  该项目不开放公开报名。收到邀请链接后，打开链接登录并接受邀请即可参与。
                </p>
              </>
            ) : (
              <>
                <h2 className="font-display text-xl font-semibold">报名参与</h2>
                {phase === "upcoming" ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    报名将于 {formatDateTime(project.startsAt)} 开始。
                  </p>
                ) : phase === "ended" ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    该测试已结束，报名通道已关闭。
                  </p>
                ) : !session ? (
                  <>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      报名需要登录 Koring Account，报名信息将与你的账号关联。
                    </p>
                    <a
                      href={loginHref}
                      className="mt-5 inline-block rounded-full bg-blue-600 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
                    >
                      登录并报名
                    </a>
                  </>
                ) : (
                  <div className="mt-5">
                    <p className="mb-5 text-sm text-muted-foreground">
                      以 {session.user.name} 的账号报名
                      {session.user.email ? `（${session.user.email}）` : ""}。
                    </p>
                    <TestingSignupForm
                      slug={project.slug}
                      fields={(project.formFields ?? []).map((field) => ({
                        key: field.key,
                        label: field.label,
                        fieldType: field.fieldType,
                        required: field.required,
                        options: field.options ?? [],
                      }))}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </aside>
      </div>
      </TestingReveal>
    </div>
  );
}

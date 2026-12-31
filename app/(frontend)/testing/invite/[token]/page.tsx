import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { AcceptInviteButton } from "@/components/testing/accept-invite";
import {
  TestingImageSettle,
  TestingRise,
} from "@/components/testing/testing-motion";
import { getReportSession } from "@/lib/report-auth";
import {
  findApplication,
  formatDateTime,
  getInviteByToken,
  inviteState,
  testingPhase,
} from "@/lib/testing";
import type { TestingProject } from "@/payload-types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "测试邀请 - Koring Team",
  robots: { index: false, follow: false },
};

const INVALID_MESSAGES: Record<string, string> = {
  disabled: "该邀请链接已被停用。",
  expired: "该邀请链接已过期。",
  "used-up": "该邀请链接的可用次数已用完。",
};

export default async function TestingInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const invite = await getInviteByToken(token);
  const project =
    invite?.project && typeof invite.project === "object"
      ? (invite.project as TestingProject)
      : null;

  if (!invite || !project || project._status !== "published") {
    return (
      <div className="pb-28 pt-16 md:pb-36">
        <div className="mx-auto max-w-xl rounded-2xl border border-border bg-[#f5f5f7] px-6 py-14 text-center dark:bg-[#1d1d1f]">
          <h1 className="font-display text-2xl font-semibold">邀请链接无效</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            该链接不存在，或对应的测试项目未发布。请确认链接完整，或联系邀请你的人。
          </p>
          <Link href="/testing" className="mt-6 inline-block text-sm text-blue-600 hover:underline dark:text-blue-400">
            查看测试项目
          </Link>
        </div>
      </div>
    );
  }

  const state = inviteState(invite);
  const phase = testingPhase(project);
  const session = await getReportSession();
  const existing = session
    ? await findApplication(project.id, session.user.sub)
    : null;
  const image =
    project.headerImage && typeof project.headerImage === "object"
      ? project.headerImage
      : null;
  const loginHref = `/api/report/oauth/start?next=${encodeURIComponent(`/testing/invite/${token}`)}`;

  return (
    <div className="pb-28 pt-12 md:pb-36 md:pt-16">
      <TestingRise className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Testing</p>
        <h1 className="mx-auto mt-4 line-clamp-2 max-w-3xl text-balance font-display text-[clamp(1.9rem,4.5vw,3.4rem)] font-semibold leading-[1.15]">
          Koring Team 邀请您参与 {project.product} 测试
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
          {project.product} · {formatDateTime(project.startsAt)} —{" "}
          {formatDateTime(project.endsAt)}
        </p>
      </TestingRise>

      {image?.url ? (
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-border">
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

      <TestingRise delay={0.12} className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border bg-[#f5f5f7] px-6 py-8 dark:bg-[#1d1d1f] md:px-10">
        <h2 className="font-display text-2xl font-semibold">{project.title}</h2>
        {project.summary ? (
          <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary}</p>
        ) : null}

        <div className="mt-8 border-t border-border/70 pt-8">
          {existing ? (
            <>
              <p className="font-display text-lg font-semibold">你已参与该测试</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                无需重复接受邀请，参与记录在「我的报名」中。
              </p>
              <Link
                href="/testing/my"
                className="mt-5 inline-block rounded-full border border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
              >
                我的报名
              </Link>
            </>
          ) : state !== "valid" ? (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {INVALID_MESSAGES[state]}如仍希望参与，请联系邀请你的人重新发送。
            </p>
          ) : phase === "ended" ? (
            <p className="text-sm leading-relaxed text-muted-foreground">
              该测试已结束，邀请不再接受。
            </p>
          ) : !session ? (
            <>
              <p className="text-sm leading-relaxed text-muted-foreground">
                接受邀请需要登录 Koring Account，测试资格将与你的账号关联。
              </p>
              <a
                href={loginHref}
                className="mt-5 inline-block rounded-full bg-blue-600 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
              >
                登录并接受邀请
              </a>
            </>
          ) : (
            <>
              <p className="mb-5 text-sm text-muted-foreground">
                以 {session.user.name} 的账号接受邀请
                {session.user.email ? `（${session.user.email}）` : ""}。
              </p>
              <AcceptInviteButton token={token} />
            </>
          )}
        </div>
      </TestingRise>
    </div>
  );
}
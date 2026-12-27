import type { ReactNode } from "react";
import { SupportSubheader } from "@/components/report/support-subheader";
import { getReportSession } from "@/lib/report-auth";

/** 子顶栏读取会话 Cookie，report 全段动态渲染 */
export const dynamic = "force-dynamic";

export default async function ReportLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getReportSession();
  return (
    <>
      <SupportSubheader
        user={
          session
            ? {
                name: session.user.name,
                email: session.user.email,
                picture: session.user.picture,
              }
            : null
        }
      />
      {children}
    </>
  );
}

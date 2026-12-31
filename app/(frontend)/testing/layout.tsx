import type { ReactNode } from "react";
import { TestingSubheader } from "@/components/testing/testing-subheader";
import { getReportSession } from "@/lib/report-auth";

/**
 * Testing 二级顶栏读取全站会话 Cookie（与 Support 同一登录状态），
 * testing 全段动态渲染。
 */
export const dynamic = "force-dynamic";

export default async function TestingLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getReportSession();
  return (
    <>
      <TestingSubheader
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

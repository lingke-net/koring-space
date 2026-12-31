import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/rivfox-admin")) {
    const adminValue = process.env.ADMIN_COOKIE_VALUE;
    const isAdmin =
      Boolean(adminValue) &&
      request.cookies.get("rivfox-admin")?.value === adminValue;

    if (!isAdmin) {
      return NextResponse.rewrite(new URL("/404", request.url));
    }
  }

  // 把路径传给根布局：/admin（Payload 后台）需要绕过官网的页眉页脚布局，
  // 由 Payload 自己的根布局渲染 html/body。
  const headers = new Headers(request.headers);
  headers.set("x-pathname", pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|ttf|woff2?)$).*)",
  ],
};

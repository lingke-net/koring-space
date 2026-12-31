"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AccountMenu,
  type AccountUser,
} from "@/components/account/account-menu";
import { cn } from "@/lib/utils";

/**
 * Testing 二级顶栏（Support 式粘性子顶栏）：
 * 左「Testing 测试」+ 导航（全部测试 / 我的报名），
 * 右全站通用账户区，登录后回跳当前页。
 */
export function TestingSubheader({ user }: { user: AccountUser | null }) {
  const pathname = usePathname() ?? "/testing";
  const nav = [
    { href: "/testing", label: "全部测试", active: pathname === "/testing" },
    {
      href: "/testing/my",
      label: "我的报名",
      active: pathname === "/testing/my",
    },
  ];

  return (
    <div className="sticky top-[calc(4rem+var(--koring-banner-h,0px))] z-40 -mx-5 border-b border-border/70 bg-background/80 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8">
      <div className="flex h-14 items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-5 sm:gap-7">
          <Link
            href="/testing"
            className="shrink-0 font-display text-[15px] font-semibold"
          >
            Testing <span className="text-muted-foreground">测试</span>
          </Link>
          <nav aria-label="Testing" className="flex items-center gap-4 sm:gap-5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap text-sm transition-colors hover:text-foreground",
                  item.active
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <AccountMenu
          user={user}
          loginNext={pathname}
          showMyTesting
          signOutLabel="退出登录"
        />
      </div>
    </div>
  );
}

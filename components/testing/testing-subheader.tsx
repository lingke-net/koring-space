"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AccountMenu,
  type AccountUser,
} from "@/components/account/account-menu";

/**
 * Testing 二级顶栏（Support 式粘性子顶栏）：
 * 左「Testing 测试」，
 * 右全站通用账户区，登录后回跳当前页。
 */
export function TestingSubheader({ user }: { user: AccountUser | null }) {
  const pathname = usePathname() ?? "/testing";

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

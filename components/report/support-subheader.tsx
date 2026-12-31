"use client";

import Link from "next/link";
import {
  AccountMenu,
  type AccountUser,
} from "@/components/account/account-menu";

export type SupportUser = AccountUser;

/**
 * Report 子顶栏：左「Support 支持」，右全站通用账户区。
 * 登录状态与 Testing 共用同一会话 Cookie，两边同步。
 */
export function SupportSubheader({ user }: { user: SupportUser | null }) {
  return (
    <div className="sticky top-[calc(4rem+var(--koring-banner-h,0px))] z-40 -mx-5 border-b border-border/70 bg-background/80 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8">
      <div className="flex h-14 items-center justify-between gap-4">
        <Link
          href="/report"
          className="font-display text-[15px] font-semibold"
        >
          Support <span className="text-muted-foreground">支持</span>
        </Link>
        <AccountMenu user={user} loginNext="/report" />
      </div>
    </div>
  );
}

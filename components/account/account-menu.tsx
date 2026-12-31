"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  LogOut,
  RefreshCw,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/report/sign-out-button";

export type AccountUser = { name: string; email: string; picture: string };

/**
 * 全站通用账户区：Support 与 Testing 二级顶栏共用。
 * 会话是同一个全站 Cookie（path=/），任一处登录/退出，另一处同步。
 * 未登录显示登录按钮（Koring Account OAuth，登录后回跳 loginNext）；
 * 已登录显示头像，点击弹出 Google 式账户浮层。
 */
export function AccountMenu({
  user,
  loginNext,
  showMyTesting = false,
  signOutLabel = "退出授权",
  hideName = false,
}: {
  user: AccountUser | null;
  /** 登录/切换账号后回跳的站内路径 */
  loginNext: string;
  /** 浮层里是否显示「我的报名」入口（Testing） */
  showMyTesting?: boolean;
  signOutLabel?: string;
  /** 按钮上只显示头像、不显示用户名（主顶栏 usernav） */
  hideName?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const loginHref = `/api/report/oauth/start?next=${encodeURIComponent(loginNext)}`;
  const initial = user
    ? (Array.from(user.name.trim())[0] ?? "K").toUpperCase()
    : "K";

  if (!user) {
    return (
      <Button
        asChild
        className="h-9 shrink-0 rounded-full px-5 text-sm font-semibold"
      >
        <a href={loginHref}>登录</a>
      </Button>
    );
  }

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${user.name} 的账户`}
        className={`flex items-center gap-2.5 rounded-full py-1 pl-1 pr-1 transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${hideName ? "" : "sm:pr-3"}`}
      >
        <span className="flex size-9 items-center justify-center overflow-hidden rounded-full bg-secondary font-display text-sm font-semibold ring-border">
          {user.picture ? (
            // 头像来自 Koring Account userinfo，域名不固定，用原生 img
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.picture}
              alt=""
              className="size-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            initial
          )}
        </span>
        {!hideName && (
          <span className="hidden max-w-32 truncate text-sm font-medium sm:block">
            {user.name}
          </span>
        )}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="账户"
          className="absolute right-0 top-[calc(100%+10px)] w-[min(320px,calc(100vw-40px))] rounded-2xl border border-border/70 bg-card p-5 shadow-xl shadow-black/5"
        >
          <div className="flex flex-col items-center text-center">
            <span className="flex size-16 items-center justify-center overflow-hidden rounded-full bg-secondary font-display text-2xl font-semibold">
              {user.picture ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.picture}
                  alt=""
                  className="size-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                initial
              )}
            </span>
            <p className="mt-3 max-w-full truncate font-display text-base font-semibold">
              {user.name}
            </p>
            {user.email ? (
              <p className="mt-0.5 max-w-full truncate text-sm text-muted-foreground">
                {user.email}
              </p>
            ) : null}
            <Button
              asChild
              variant="outline"
              className="mt-4 h-9 rounded-full px-4 text-sm"
            >
              <a
                href="https://account.koring.space"
                target="_blank"
                rel="noopener noreferrer"
              >
                <UserRound className="size-4" aria-hidden="true" />
                管理 Koring Account
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="mt-5 divide-y divide-border/70 border-t border-border/70">
            {showMyTesting ? (
              <Link
                href="/testing/my"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 py-3 text-sm transition-colors hover:text-muted-foreground"
              >
                <ClipboardList className="size-4" aria-hidden="true" />
                我的报名
              </Link>
            ) : null}
            <a
              href={loginHref}
              className="flex items-center gap-3 py-3 text-sm transition-colors hover:text-muted-foreground"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              切换账号
            </a>
            <div className="flex items-center gap-3 py-3">
              <LogOut className="size-4 shrink-0" aria-hidden="true" />
              <SignOutButton
                label={signOutLabel}
                className="h-auto border-0 bg-transparent p-0 text-sm shadow-none hover:bg-transparent"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

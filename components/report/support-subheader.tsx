"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, LogOut, RefreshCw, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/report/sign-out-button";

export type SupportUser = { name: string; email: string; picture: string };

/**
 * Report 子顶栏：左「Support 支持」，右账户区。
 * 未登录显示登录按钮（走现有 Koring Account OAuth）；
 * 已登录显示头像，点击弹出 Google 式账户浮层。
 */
export function SupportSubheader({ user }: { user: SupportUser | null }) {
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

  const initial = user
    ? (Array.from(user.name.trim())[0] ?? "K").toUpperCase()
    : "K";

  return (
    <div className="sticky top-16 z-40 -mx-5 border-b border-border/70 bg-background/80 px-5 backdrop-blur-xl sm:-mx-8 sm:px-8">
      <div className="flex h-14 items-center justify-between gap-4">
        <Link
          href="/report"
          className="font-display text-[15px] font-semibold tracking-tight"
        >
          Support <span className="text-muted-foreground">支持</span>
        </Link>

        {user ? (
          <div ref={rootRef} className="relative">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-label={`${user.name} 的账户`}
              className="flex size-9 items-center justify-center overflow-hidden rounded-full bg-secondary font-display text-sm font-semibold ring-border transition hover:ring-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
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
                  <a
                    href="/api/report/oauth/start?next=%2Freport"
                    className="flex items-center gap-3 py-3 text-sm transition-colors hover:text-muted-foreground"
                  >
                    <RefreshCw className="size-4" aria-hidden="true" />
                    切换账号
                  </a>
                  <div className="flex items-center gap-3 py-3">
                    <LogOut className="size-4 shrink-0" aria-hidden="true" />
                    <SignOutButton className="h-auto border-0 bg-transparent p-0 text-sm shadow-none hover:bg-transparent" />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <Button
            asChild
            className="h-9 shrink-0 rounded-full px-5 text-sm font-semibold"
          >
            <a href="/api/report/oauth/start?next=%2Freport">登录</a>
          </Button>
        )}
      </div>
    </div>
  );
}

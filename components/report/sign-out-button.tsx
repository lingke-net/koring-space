"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * 退出 Koring Account 授权：POST /api/report/logout → 刷新页面。
 * 服务端会尝试撤销 Account 侧 token（失败忽略）并清除本地签名 Cookie。
 */
export function SignOutButton({
  className,
  label = "退出授权",
}: {
  className?: string;
  label?: string;
}) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSignOut() {
    if (pending) return;
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch("/api/report/logout", {
        method: "POST",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`logout failed: ${response.status}`);
      window.location.reload();
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <Button
        type="button"
        variant="outline"
        onClick={handleSignOut}
        disabled={pending}
        aria-busy={pending || undefined}
        className={cn("h-9 rounded-full px-4 text-sm", className)}
      >
        {pending ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : null}
        {pending ? "退出中…" : label}
      </Button>
      {failed ? (
        <span role="alert" className="text-xs text-destructive">
          退出失败，请重试
        </span>
      ) : null}
    </span>
  );
}

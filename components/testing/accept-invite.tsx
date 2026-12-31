"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AcceptInviteButton({ token }: { token: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [slug, setSlug] = useState("");

  async function accept() {
    setState("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/testing/invite/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.message || "接受邀请失败，请稍后再试。");
      }
      setState("done");
      setSlug(typeof data?.slug === "string" ? data.slug : "");
      setMessage(data?.message || "已接受邀请，测试资格已开通。");
      router.refresh();
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "接受邀请失败，请稍后再试。");
    }
  }

  if (state === "done") {
    return (
      <div>
        <p className="font-display text-lg font-semibold">已参与测试</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{message}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {slug ? (
            <a
              href={`/testing/${slug}`}
              className="rounded-full bg-blue-600 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
            >
              查看测试项目
            </a>
          ) : null}
          <a
            href="/testing/my"
            className="rounded-full border border-border px-7 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
          >
            我的报名
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={accept}
        disabled={state === "submitting"}
        className="rounded-full bg-blue-600 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 dark:bg-blue-500 dark:hover:bg-blue-400"
      >
        {state === "submitting" ? "处理中…" : "接受邀请"}
      </button>
      {state === "error" && message ? (
        <p className="mt-3 text-sm text-red-600 dark:text-red-400">{message}</p>
      ) : null}
    </div>
  );
}

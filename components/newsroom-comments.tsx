"use client";

import { useState } from "react";

type CommentItem = {
  id: number;
  nickname: string;
  content: string;
  createdAt: string;
};

export function NewsroomComments({
  articleId,
  comments,
}: {
  articleId: number;
  comments: CommentItem[];
}) {
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [state, setState] = useState<
    "idle" | "submitting" | "done" | "error"
  >("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!nickname.trim() || !content.trim()) {
      setState("error");
      setError("请填写昵称和评论内容。");
      return;
    }
    setState("submitting");
    setError("");
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          article: articleId,
          nickname: nickname.trim(),
          content: content.trim(),
        }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.errors?.[0]?.message || "提交失败，请稍后再试。",
        );
      }
      setState("done");
      setContent("");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "提交失败，请稍后再试。");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/40";

  return (
    <section className="mt-16 border-t border-border pt-10">
      <h2 className="text-2xl font-bold tracking-tight">
        评论
        {comments.length > 0 ? (
          <span className="ml-3 font-mono text-sm font-normal text-muted-foreground">
            {comments.length}
          </span>
        ) : null}
      </h2>

      {comments.length > 0 ? (
        <ul className="mt-8 space-y-0">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="border-t border-border py-5 first:border-t-0 first:pt-0"
            >
              <p className="text-sm">
                <span className="font-medium">{comment.nickname}</span>
                <span className="ml-3 font-mono text-xs text-muted-foreground">
                  {new Date(comment.createdAt).toLocaleString("zh-CN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </p>
              <p className="mt-2 leading-relaxed whitespace-pre-wrap">
                {comment.content}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-muted-foreground">还没有评论。</p>
      )}

      <form onSubmit={submit} className="mt-10 max-w-xl space-y-4">
        <h3 className="text-lg font-bold tracking-tight">发表评论</h3>
        <input
          value={nickname}
          onChange={(event) => setNickname(event.target.value)}
          placeholder="昵称"
          maxLength={40}
          required
          className={inputClass}
        />
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="写下你的想法"
          maxLength={1000}
          required
          rows={4}
          className={`${inputClass} resize-y`}
        />
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={state === "submitting"}
            className="rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {state === "submitting" ? "提交中…" : "提交评论"}
          </button>
          {state === "done" ? (
            <p className="text-sm text-muted-foreground">
              评论已提交，审核后显示。
            </p>
          ) : null}
          {state === "error" ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : null}
        </div>
      </form>
    </section>
  );
}

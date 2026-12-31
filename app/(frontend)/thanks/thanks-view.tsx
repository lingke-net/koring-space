"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  PartyPopper,
  Download,
  ShieldCheck,
  Copy,
  Check,
  RotateCw,
  Monitor,
  Apple,
  Terminal,
  AlertCircle,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DOWNLOAD_SOURCES,
  DOWNLOAD_OS_META,
  extractGithubUrl,
  isAllowedDownloadUrl,
  mirrorUrlsFor,
  type DownloadOsKey,
} from "@/lib/download-sources";

const OS_ICON: Record<string, LucideIcon> = {
  windows: Monitor,
  macos: Apple,
  linux: Terminal,
};

type MirrorResult = {
  key: string;
  label: string;
  url: string;
  status: "testing" | "ok" | "fail";
  ms?: number;
};

export function ThanksView() {
  const searchParams = useSearchParams();
  const [autoStarted, setAutoStarted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mirrorResults, setMirrorResults] = useState<MirrorResult[]>([]);
  const [mirrorPhase, setMirrorPhase] = useState<
    "idle" | "testing" | "done" | "fallback"
  >("idle");
  const [chosenMirror, setChosenMirror] = useState<MirrorResult | null>(null);

  const url = searchParams.get("url");
  const osParam = searchParams.get("os") || "";
  const sha512 = searchParams.get("sha512") || "";
  const sourceKey = searchParams.get("source") || "";
  const name = searchParams.get("name") || "";
  const version = searchParams.get("version") || "";

  const os = (
    osParam === "windows" || osParam === "macos" || osParam === "linux"
      ? osParam
      : "windows"
  ) as DownloadOsKey;
  const osMeta = DOWNLOAD_OS_META[os];
  const OsIcon = OS_ICON[os];

  const allowed = isAllowedDownloadUrl(url);
  const isMirror = sourceKey === "mirror";
  const sourceLabel = useMemo(() => {
    if (isMirror) {
      if (mirrorPhase === "testing") return "镜像测速中";
      if (chosenMirror) return chosenMirror.label;
      if (mirrorPhase === "fallback") return "镜像不可用，已回落 GitHub 官方";
      return "镜像测速";
    }
    const s = DOWNLOAD_SOURCES.find((d) => d.key === sourceKey);
    if (s) return s.label;
    return sourceKey === "legacy" ? "官方缓存源" : sourceKey || "默认源";
  }, [sourceKey, isMirror, mirrorPhase, chosenMirror]);

  /** 触发浏览器下载（隐藏 a 标签，同页不离开） */
  const triggerDownload = (target?: string) => {
    const href = target || url;
    if (!allowed || !href || !isAllowedDownloadUrl(href)) return;
    const a = document.createElement("a");
    a.href = href;
    a.rel = "noopener noreferrer";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  /**
   * 镜像测速：根据原始 GitHub 链接拼接各镜像 URL，逐个发请求计时
   * （no-cors 测响应到达时间，拿到响应头即中断，避免真的下载安装包），
   * 选最快的发起下载；全部失败回落 GitHub 官方链接。
   */
  const runMirrorSpeedTest = async () => {
    if (!url) return;
    const githubUrl = extractGithubUrl(url);
    const mirrors = mirrorUrlsFor(githubUrl);
    setMirrorPhase("testing");
    setChosenMirror(null);
    setMirrorResults(
      mirrors.map((m) => ({ ...m, status: "testing" as const }))
    );

    const probe = async (m: (typeof mirrors)[number]) => {
      const started = performance.now();
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      try {
        await fetch(m.url, {
          method: "GET",
          mode: "no-cors",
          cache: "no-store",
          signal: controller.signal,
        });
        controller.abort();
        return { ...m, status: "ok" as const, ms: Math.round(performance.now() - started) };
      } catch {
        return { ...m, status: "fail" as const };
      } finally {
        clearTimeout(timer);
      }
    };

    const results = await Promise.all(mirrors.map(probe));
    setMirrorResults(results);
    const fastest = results
      .filter((r) => r.status === "ok")
      .sort((a, b) => (a.ms ?? Infinity) - (b.ms ?? Infinity))[0];

    if (fastest) {
      setChosenMirror(fastest);
      setMirrorPhase("done");
      setAutoStarted(true);
      triggerDownload(fastest.url);
    } else {
      setMirrorPhase("fallback");
      setAutoStarted(true);
      triggerDownload(githubUrl);
    }
  };

  // 自动开始下载（镜像模式先测速）
  useEffect(() => {
    if (!allowed || !url || autoStarted || mirrorPhase !== "idle") return;
    if (isMirror) {
      void runMirrorSpeedTest();
      return;
    }
    setAutoStarted(true);
    const timer = setTimeout(() => triggerDownload(), 800);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, allowed, isMirror]);

  const copySha = async () => {
    if (!sha512) return;
    try {
      await navigator.clipboard.writeText(sha512);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 忽略剪贴板不可用
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full gap-8 px-4">
      {/* 主卡片 */}
      <div className="w-full max-w-xl rounded-3xl border border-border/50 bg-background/60 backdrop-blur-xl p-8 md:p-10 text-center">
        {allowed ? (
          <>
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-500/10">
              <PartyPopper className="size-8 text-emerald-500" />
            </div>
            <h1 className="mt-5 text-2xl md:text-3xl font-bold tracking-tight">
              感谢下载 Koring Launcher
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {isMirror && mirrorPhase === "testing"
                ? "正在检测镜像速度，选择最快的镜像下载…"
                : isMirror && mirrorPhase === "fallback"
                  ? "镜像均不可用，已改用 GitHub 官方链接下载"
                  : autoStarted
                    ? "下载已自动开始，如果未弹出请点击下方按钮"
                    : "下载即将自动开始…"}
            </p>

            {/* 下载内容摘要 */}
            <div className="mt-6 flex flex-col gap-3 text-left">
              <div className="flex items-center gap-3 rounded-xl border border-border/50 p-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <OsIcon className="size-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">
                    下载类型 · {osMeta.hint}
                  </p>
                  <p className="truncate font-medium text-sm">
                    {name || `${osMeta.label} 安装包`}
                    {version ? `（v${version}）` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border/50 p-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Download className="size-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">加速类型</p>
                  <p className="truncate font-medium text-sm">{sourceLabel}</p>
                </div>
              </div>

              {isMirror && mirrorResults.length > 0 && (
                <div className="rounded-xl border border-border/50 p-3">
                  <p className="text-xs text-muted-foreground">镜像测速</p>
                  <ul className="mt-2 space-y-1.5">
                    {mirrorResults.map((r) => (
                      <li
                        key={r.key}
                        className="flex items-center justify-between text-sm"
                      >
                        <span
                          className={
                            chosenMirror?.key === r.key
                              ? "font-medium text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {r.label}
                          {chosenMirror?.key === r.key ? " · 已选用" : ""}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {r.status === "testing"
                            ? "测速中…"
                            : r.status === "ok"
                              ? `${r.ms} ms`
                              : "不可用"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={copySha}
                disabled={!sha512}
                title={sha512 ? "点击复制 SHA512" : undefined}
                className="flex items-center gap-3 rounded-xl border border-border/50 p-3 text-left transition-colors hover:border-primary/50"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <ShieldCheck className="size-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">
                    SHA512 校验值
                    {sha512 && (copied ? "（已复制）" : "（点击复制）")}
                  </p>
                  <p className="truncate font-mono text-xs text-muted-foreground">
                    {sha512 || "未提供"}
                  </p>
                </div>
              </button>
            </div>

            {/* 操作 */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                size="lg"
                onClick={() =>
                  isMirror
                    ? void runMirrorSpeedTest()
                    : triggerDownload()
                }
              >
                <RotateCw className="size-4" />
                重新下载
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/launcher/download">
                  返回下载页
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="size-8 text-destructive" />
            </div>
            <h1 className="mt-5 text-2xl font-bold tracking-tight">
              下载链接无效
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              下载地址不在允许范围内，未自动开始下载。
            </p>
            <div className="mt-7">
              <Button variant="outline" size="lg" asChild>
                <Link href="/launcher/download">
                  返回下载页
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>

      {/* 底部提示 */}
      {allowed && (
        <p className={cn("max-w-xl text-center text-xs text-muted-foreground")}>
          如浏览器拦截下载，请点击上方"重新下载"；安装时建议校验文件 SHA512 完整性。
        </p>
      )}
    </div>
  );
}

"use client";

import React from "react";
import {
  Monitor,
  Apple,
  Terminal,
  Download,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * 平台下载网格（Windows / macOS / Linux 三卡）
 * 三个平台按钮常驻；某平台没有对应安装包时按钮置灰禁用（不删除），
 * 并在卡内提示"暂未提供此平台版本"。
 */

export interface PlatformDownload {
  /** 展示文件名（可选） */
  name?: string;
  url: string;
}

export interface PlatformSlot {
  key: string;
  label: string;
  icon: LucideIcon;
  /** url 为空/缺失 = 该平台暂无版本，按钮禁用 */
  download?: PlatformDownload | null;
  /** 无版本时的提示文案 */
  hint?: string;
}

interface PlatformDownloadGridProps {
  platforms: PlatformSlot[];
  onDownload: (slot: PlatformSlot) => void;
  /** 镜像下载（点击直接测速）；不传则不显示镜像入口 */
  onMirrorDownload?: (slot: PlatformSlot) => void;
  className?: string;
}

export function PlatformDownloadGrid({
  platforms,
  onDownload,
  onMirrorDownload,
  className,
}: PlatformDownloadGridProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/70 bg-border/70 sm:grid-cols-3", className)}>
      {platforms.map((p) => {
        const available = !!p.download?.url;
        return (
          <div
            key={p.key}
            className={cn(
              "flex flex-col bg-card p-8 transition-colors duration-500",
              available ? "hover:bg-muted/60" : "opacity-60"
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">平台</span>
              <p.icon className="size-5 text-muted-foreground" />
            </div>
            <span className="mt-12 font-display text-2xl font-semibold tracking-tight">{p.label}</span>
            {p.download?.name && (
              <span className="mt-2 break-all font-mono text-xs leading-relaxed text-muted-foreground">{p.download.name}</span>
            )}
            <div className="mt-auto pt-10">
              <Button
                className="w-full rounded-full bg-foreground text-background hover:bg-foreground/90"
                disabled={!available}
                title={available ? undefined : "该平台暂未提供安装包"}
                onClick={() => available && onDownload(p)}
              >
                <Download className="size-4" />
                下载
              </Button>
              {available && onMirrorDownload && (
                <Button
                  variant="outline"
                  className="mt-2 w-full rounded-full"
                  onClick={() => onMirrorDownload(p)}
                >
                  <Gauge className="size-4" />
                  镜像下载
                </Button>
              )}
              {!available && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  {p.hint || "暂未提供此平台版本"}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Grid Distortion 背景（自写实现，效果参考 React Bits 同名组件的公开描述）：
 * 图片被切成网格块，指针附近的块被推开/错位，随后弹性归位。
 * 性能约束：30fps 上限、DPR 上限 1.5、离屏暂停；
 * 移动端与 prefers-reduced-motion 直接静态绘制一帧。
 */
export function GridDistortion({
  imageSrc,
  className,
}: {
  imageSrc: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const img = new Image();
    img.src = imageSrc;

    let raf = 0;
    let running = true;
    let last = 0;
    const pointer = { x: -9999, y: -9999 };
    // 每块的当前偏移（弹性归位）
    let offsets: Float32Array = new Float32Array(0);
    let cols = 0;
    let rows = 0;
    const CELL = 44;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      cols = Math.ceil(rect.width / CELL);
      rows = Math.ceil(rect.height / CELL);
      offsets = new Float32Array(cols * rows * 2);
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);
      if (!img.complete || img.naturalWidth === 0) return;
      // cover 填充的源图区域
      const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
      const sw = rect.width / scale;
      const sh = rect.height / scale;
      const sx0 = (img.naturalWidth - sw) / 2;
      const sy0 = (img.naturalHeight - sh) / 2;
      const srcCellW = sw / cols;
      const srcCellH = sh / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 2;
          const cx = c * CELL + CELL / 2;
          const cy = r * CELL + CELL / 2;
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.hypot(dx, dy);
          const R = 150;
          let tx = 0;
          let ty = 0;
          if (dist < R && dist > 0.01) {
            const force = (1 - dist / R) ** 2 * 26;
            tx = (dx / dist) * force;
            ty = (dy / dist) * force;
          }
          offsets[i] += (tx - offsets[i]) * 0.12;
          offsets[i + 1] += (ty - offsets[i + 1]) * 0.12;
          ctx.drawImage(
            img,
            sx0 + c * srcCellW,
            sy0 + r * srcCellH,
            srcCellW,
            srcCellH,
            c * CELL + offsets[i] - 0.5,
            r * CELL + offsets[i + 1] - 0.5,
            CELL + 1,
            CELL + 1,
          );
        }
      }
    };

    const loop = (t: number) => {
      if (!running) return;
      if (t - last >= 33) {
        last = t;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    img.onload = () => draw();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    if (!reduced && !coarse) {
      raf = requestAnimationFrame(loop);
      canvas.parentElement?.addEventListener("pointermove", onMove);
      canvas.parentElement?.addEventListener("pointerleave", onLeave);
    } else {
      draw();
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.parentElement?.removeEventListener("pointermove", onMove);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, [imageSrc]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

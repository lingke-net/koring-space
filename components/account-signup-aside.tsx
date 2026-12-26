"use client";

import { useEffect, useRef, useState } from "react";

const messages = [
  {
    headline: "降低游玩与创作的门槛。",
    detail: "把复杂留给工具，把时间还给玩家。",
  },
  {
    headline: "让好作品被更多人看见。",
    detail: "为创作者搭建可靠的工具与长期支持。",
  },
  {
    headline: "和社区一起，把想法变成作品。",
    detail: "每个项目都从真实的玩家与开发者需求出发。",
  },
];

export function AccountSignupAside() {
  const panelRef = useRef<HTMLElement>(null);
  const [activeMessage, setActiveMessage] = useState(0);

  useEffect(() => {
    const canvas = panelRef.current?.querySelector("canvas");
    const panel = panelRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !panel || !context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw();
    });

    const resize = () => {
      const bounds = panel.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      const spacing = 38;
      const centerX = pointer.active
        ? pointer.x
        : width * (0.52 + Math.sin(time * 0.00022) * 0.12);
      const centerY = pointer.active
        ? pointer.y
        : height * (0.48 + Math.cos(time * 0.00019) * 0.1);
      const radius = Math.max(width, height) * 0.36;

      const point = (x: number, y: number) => {
        const dx = x - centerX;
        const dy = y - centerY;
        const distance = Math.hypot(dx, dy);
        const influence = Math.exp(-((distance / radius) ** 2)) * (pointer.active ? 30 : 17);
        const swirl = Math.sin(distance * 0.018 - time * 0.001) * influence;
        const divisor = distance || 1;
        return [
          x + (dx / divisor) * influence - (dy / divisor) * swirl,
          y + (dy / divisor) * influence + (dx / divisor) * swirl,
        ];
      };

      const drawLine = (vertical: boolean, start: number) => {
        context.beginPath();
        for (let index = 0; index <= 18; index++) {
          const progress = index / 18;
          const x = vertical ? start : progress * width;
          const y = vertical ? progress * height : start;
          const [distortedX, distortedY] = point(x, y);
          if (index === 0) context.moveTo(distortedX, distortedY);
          else context.lineTo(distortedX, distortedY);
        }
        context.stroke();
      };

      context.lineWidth = 1;
      context.strokeStyle = "rgba(151, 185, 255, 0.2)";
      for (let x = 0; x <= width; x += spacing) drawLine(true, x);
      for (let y = 0; y <= height; y += spacing) drawLine(false, y);

      if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = panel.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
      if (reduceMotion) draw();
    };
    const onPointerLeave = () => {
      pointer.active = false;
      if (reduceMotion) draw();
    };

    observer.observe(panel);
    panel.addEventListener("pointermove", onPointerMove);
    panel.addEventListener("pointerleave", onPointerLeave);
    resize();
    draw();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      panel.removeEventListener("pointermove", onPointerMove);
      panel.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveMessage((current) => (current + 1) % messages.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const message = messages[activeMessage];

  return (
    <aside
      ref={panelRef}
      className="relative flex min-h-[310px] flex-col justify-between overflow-hidden bg-[#101a2d] px-7 py-8 text-white sm:px-10 sm:py-10 md:min-h-full md:px-12 md:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_42%,rgba(37,99,235,0.2),transparent_58%),linear-gradient(145deg,#101a2d_15%,#13223c_100%)]"
      />
      <canvas aria-hidden="true" className="pointer-events-none absolute inset-0" />

      <div className="relative flex items-center justify-between gap-4">
        <p className="font-mono text-xs font-medium tracking-[0.18em] text-blue-200">
          KORING TEAM
        </p>
        <span className="inline-flex items-center gap-2 text-xs text-white/55">
          <span className="size-1.5 rounded-full bg-blue-300" />
          为玩家与创作者而建
        </span>
      </div>

      <div className="relative my-12 max-w-lg md:my-auto">
        <p className="mb-5 text-sm text-white/55">我们相信</p>
        <h2
          key={message.headline}
          className="text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.2] tracking-tight"
        >
          {message.headline}
        </h2>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-white/65">
          {message.detail}
        </p>
      </div>

      <div className="relative flex items-center justify-between border-t border-white/15 pt-5">
        <p className="text-xs text-white/45">工具为人服务，创造因分享而延续。</p>
        <div className="flex items-center gap-2" aria-label="理念轮播">
          {messages.map((item, index) => (
            <span
              key={item.headline}
              aria-current={index === activeMessage ? "true" : undefined}
              className={`h-1 rounded-full transition-all duration-500 ${
                index === activeMessage ? "w-6 bg-blue-300" : "w-1.5 bg-white/35"
              }`}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

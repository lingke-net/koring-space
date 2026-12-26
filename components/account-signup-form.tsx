"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ACCOUNT_SIGNUP_URL = "https://account.koring.space/auth/sign-up";
const ACCOUNT_LOGIN_URL = "https://account.koring.space/auth/login";

// 与全站一致的控件样式：rounded-full 药丸形、发丝边框、中性色（同顶栏/CTA 按钮与站内搜索框）
const INPUT_CLASS =
  "h-auto rounded-full border-border bg-card px-5 py-3 text-sm shadow-none transition-colors focus-visible:border-foreground focus-visible:ring-0";
const BUTTON_CLASS =
  "h-auto w-full rounded-full bg-foreground px-6 py-3 text-sm text-background transition-transform duration-300 hover:scale-[1.03] hover:bg-foreground active:scale-[0.98]";

/**
 * 无图网格背景：canvas 画网格线，缓慢漂移；指针附近网格被推开扭曲并微亮。
 * 限 30fps、DPR 上限 1.5；减动效静止绘制；触屏无指针时只有缓慢漂移。
 */
function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let phase = 0;
    let running = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const gap = 56;
      const step = 28;
      const drift = reduced ? 0 : (phase % gap);
      const dark = document.documentElement.classList.contains("dark");
      const baseAlpha = dark ? 0.16 : 0.14;

      const displace = (x: number, y: number): [number, number, number] => {
        if (!pointer.active) return [x, y, 0];
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const radius = 190;
        if (dist > radius || dist === 0) return [x, y, 0];
        const force = (1 - dist / radius) ** 2;
        const push = force * 26;
        return [x + (dx / dist) * push, y + (dy / dist) * push, force];
      };

      const line = (points: [number, number, number][]) => {
        for (let i = 0; i < points.length - 1; i++) {
          const [x1, y1, f1] = points[i];
          const [x2, y2, f2] = points[i + 1];
          const glow = Math.max(f1, f2);
          ctx.strokeStyle = dark
            ? `rgba(255,255,255,${baseAlpha + glow * 0.45})`
            : `rgba(0,0,0,${baseAlpha + glow * 0.4})`;
          ctx.lineWidth = 1 + glow * 0.8;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      };

      // 竖线（随漂移横移）
      for (let x = -gap + drift; x <= width + gap; x += gap) {
        const pts: [number, number, number][] = [];
        for (let y = -step; y <= height + step; y += step) pts.push(displace(x, y));
        line(pts);
      }
      // 横线（随漂移纵移）
      for (let y = -gap + drift; y <= height + gap; y += gap) {
        const pts: [number, number, number][] = [];
        for (let x = -step; x <= width + step; x += step) pts.push(displace(x, y));
        line(pts);
      }
      void t;
    };

    const loop = (t: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (t - last < 33) return; // 30fps 上限
      const dt = Math.min(t - last, 100);
      last = t;
      phase += dt * 0.012; // 缓慢漂移
      draw(t);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = e.pointerType === "mouse" || e.pointerType === "pen";
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    if (!reduced) raf = requestAnimationFrame(loop);
    else draw(0);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        maskImage:
          "radial-gradient(ellipse 85% 75% at 30% 45%, black 35%, transparent 82%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 75% at 30% 45%, black 35%, transparent 82%)",
      }}
    />
  );
}

/**
 * 排版：窄栏居左、标题/标签/输入/按钮全部左对齐、
 * 标签在输入框上方、细分隔线、底部小字链接。颜色与字体保持全站中性白灰 + 方圆体。
 * 动画：入场逐项淡入上移、两步滑动过渡、背景网格漂移 + 指针扭曲。
 */
export function AccountSignupForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState<string | null>(null);
  const nicknameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 2) nicknameRef.current?.focus();
  }, [step]);

  const submitEmail = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("请输入有效的邮箱地址");
      return;
    }
    setError(null);
    setDirection(1);
    setStep(2);
  };

  const submitNickname = (e: FormEvent) => {
    e.preventDefault();
    const name = nickname.trim();
    if (!name) {
      setError("请设置一个昵称");
      return;
    }
    const params = new URLSearchParams({ nickname: name, email: email.trim() });
    window.location.href = `${ACCOUNT_SIGNUP_URL}?${params.toString()}`;
  };

  const rise = (delay: number) => ({
    className: "signup-rise",
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <div className="relative left-1/2 w-screen max-w-none -translate-x-1/2">
      <div className="relative flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden py-20">
        <GridBackground />
        <style>{`
          @keyframes signup-rise {
            from { opacity: 0; transform: translateY(22px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .signup-rise {
            opacity: 0;
            animation: signup-rise 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
          @keyframes signup-step-next {
            from { opacity: 0; transform: translateX(44px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes signup-step-back {
            from { opacity: 0; transform: translateX(-44px); }
            to { opacity: 1; transform: translateX(0); }
          }
          .signup-step-next { animation: signup-step-next 0.55s cubic-bezier(0.22, 1, 0.36, 1); }
          .signup-step-back { animation: signup-step-back 0.55s cubic-bezier(0.22, 1, 0.36, 1); }
          @media (prefers-reduced-motion: reduce) {
            .signup-rise, .signup-step-next, .signup-step-back {
              opacity: 1;
              animation: none;
            }
          }
        `}</style>

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* 居左窄栏 */}
        <section className="w-full max-w-[380px] text-left">
          <div
            key={step}
            className={step === 1 && direction === 1 ? "" : direction === 1 ? "signup-step-next" : "signup-step-back"}
          >
          {step === 1 ? (
            <>
              <h1 {...rise(0)} className={`signup-rise font-display text-[clamp(1.75rem,4vw,2.25rem)] font-semibold leading-[1.08] tracking-tight`}>
                Hello, Welcome!
              </h1>
              <p {...rise(110)} className="signup-rise mt-4 text-[15px] text-muted-foreground">
                输入您的邮箱以继续
              </p>

              <form onSubmit={submitEmail} className="mt-10 space-y-3" noValidate>
                <div {...rise(220)}>
                <label htmlFor="signup-email" className="mb-3 block text-sm font-medium">
                  邮箱地址
                </label>
                <Input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  placeholder="you@example.com"
                  value={email}
                  aria-invalid={error ? true : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  className={INPUT_CLASS}
                />
                </div>
                {error ? (
                  <p className="text-left text-xs text-destructive">{error}</p>
                ) : null}
                <div {...rise(330)}>
                <Button type="submit" className={BUTTON_CLASS}>
                  注册
                  <ArrowRight className="h-4 w-4" />
                </Button>
                </div>
              </form>

              <div {...rise(440)}>
              <div className="my-8 h-px bg-border" aria-hidden />
              <p className="text-sm text-muted-foreground">
                已有帐户？
                <Link
                  href={ACCOUNT_LOGIN_URL}
                  className="ml-1 font-medium text-foreground underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  登录
                </Link>
              </p>
              </div>
            </>
          ) : (
            <>
              <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-semibold leading-[1.08] tracking-tight">
                设置一个昵称
              </h1>
              <p className="mt-4 text-[15px] text-muted-foreground">
                这是你在 Koring 对外显示的名字
              </p>

              <form onSubmit={submitNickname} className="mt-10 space-y-3" noValidate>
                <label htmlFor="signup-nickname" className="block text-sm font-medium">
                  昵称
                </label>
                <Input
                  id="signup-nickname"
                  ref={nicknameRef}
                  type="text"
                  autoComplete="nickname"
                  maxLength={32}
                  placeholder="对外显示的名字"
                  value={nickname}
                  aria-invalid={error ? true : undefined}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    if (error) setError(null);
                  }}
                  className={INPUT_CLASS}
                />
                {error ? (
                  <p className="text-left text-xs text-destructive">{error}</p>
                ) : null}
                <Button type="submit" className={BUTTON_CLASS}>
                  完成
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div className="my-8 h-px bg-border" aria-hidden />

              <button
                type="button"
                onClick={() => {
                  setDirection(-1);
                  setStep(1);
                  setError(null);
                }}
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                {email.trim()}
              </button>
            </>
          )}
          </div>
        </section>

        {/* 底部小字 */}
        <p {...rise(550)} className="signup-rise mt-16 text-xs text-muted-foreground">
          Koring Account · Koring Team
        </p>
        </div>
      </div>
    </div>
  );
}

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
 * 排版：窄栏居左、标题/标签/输入/按钮全部左对齐、
 * 标签在输入框上方、细分隔线、底部小字链接。颜色与字体保持全站中性白灰 + 方圆体。
 * 无背景图；背景只有极淡的网格线缓慢漂移（减动效时静止）。
 */
export function AccountSignupForm() {
  const [step, setStep] = useState<1 | 2>(1);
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

  return (
    <div className="relative left-1/2 w-screen max-w-none -translate-x-1/2">
      <div className="relative flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden py-20">
        {/* 无图背景：极淡网格线缓慢漂移 */}
        <div
          aria-hidden
          className="signup-grid-bg pointer-events-none absolute inset-0"
        />
        <style>{`
          .signup-grid-bg {
            background-image:
              linear-gradient(to right, color-mix(in oklab, var(--border) 55%, transparent) 1px, transparent 1px),
              linear-gradient(to bottom, color-mix(in oklab, var(--border) 55%, transparent) 1px, transparent 1px);
            background-size: 72px 72px;
            mask-image: radial-gradient(ellipse 70% 60% at 28% 42%, black 30%, transparent 75%);
            -webkit-mask-image: radial-gradient(ellipse 70% 60% at 28% 42%, black 30%, transparent 75%);
            animation: signup-grid-drift 24s linear infinite;
          }
          @keyframes signup-grid-drift {
            from { background-position: 0 0, 0 0; }
            to { background-position: 72px 72px, 72px 72px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .signup-grid-bg { animation: none; }
          }
        `}</style>

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* 居左窄栏 */}
        <section className="w-full max-w-[380px] text-left">
          {step === 1 ? (
            <>
              <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] font-semibold leading-[1.08] tracking-tight">
                Hello, Welcome!
              </h1>
              <p className="mt-4 text-[15px] text-muted-foreground">
                输入您的邮箱以继续
              </p>

              <form onSubmit={submitEmail} className="mt-10 space-y-3" noValidate>
                <label htmlFor="signup-email" className="block text-sm font-medium">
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
                {error ? (
                  <p className="text-left text-xs text-destructive">{error}</p>
                ) : null}
                <Button type="submit" className={BUTTON_CLASS}>
                  注册
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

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
        </section>

        {/* 底部小字 */}
        <p className="mt-16 text-xs text-muted-foreground">
          Koring Account · Koring Team
        </p>
        </div>
      </div>
    </div>
  );
}

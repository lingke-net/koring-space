"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GridDistortion } from "@/components/grid-distortion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ACCOUNT_SIGNUP_URL = "https://account.koring.space/auth/sign-up";
const ACCOUNT_LOGIN_URL = "https://account.koring.space/auth/login";

// 与全站一致的控件样式：rounded-full 药丸形、发丝边框、中性色（同顶栏/CTA 按钮与站内搜索框）
const INPUT_CLASS =
  "h-auto rounded-full border-border bg-card px-5 py-3 text-sm shadow-none transition-colors focus-visible:border-foreground focus-visible:ring-0";
const BUTTON_CLASS =
  "h-auto w-full rounded-full bg-foreground px-6 py-3 text-sm text-background transition-transform duration-300 hover:scale-[1.03] hover:bg-foreground active:scale-[0.98]";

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
      {/* 全屏 Grid Distortion 动画背景 */}
      <div className="relative flex min-h-[calc(100svh-64px)] items-center justify-center overflow-hidden px-5 py-14">
        <GridDistortion
          imageSrc="/screenshots/launcher-home.png"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />

        {/* 居中表单 */}
        <section className="relative w-full max-w-sm rounded-2xl border border-border bg-card/90 p-8 shadow-sm backdrop-blur">
          {step === 1 ? (
            <>
              <h1 className="text-center font-display text-4xl font-semibold tracking-tight">
                Hello, Welcome!
              </h1>
              <p className="mt-3 text-center text-[15px] text-muted-foreground">
                输入您的邮箱以继续
              </p>
              <form onSubmit={submitEmail} className="mt-8 space-y-3" noValidate>
                <label htmlFor="signup-email" className="sr-only">
                  邮箱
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
                {error ? <p className="text-xs text-destructive">{error}</p> : null}
                <Button type="submit" className={BUTTON_CLASS}>
                  注册
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
              <p className="mt-6 text-center text-sm text-muted-foreground">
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
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setError(null);
                }}
                className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                {email.trim()}
              </button>
              <h1 className="text-center font-display text-4xl font-semibold tracking-tight">
                设置一个昵称
              </h1>
              <form onSubmit={submitNickname} className="mt-8 space-y-3" noValidate>
                <label htmlFor="signup-nickname" className="sr-only">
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
                {error ? <p className="text-xs text-destructive">{error}</p> : null}
                <Button type="submit" className={BUTTON_CLASS}>
                  完成
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

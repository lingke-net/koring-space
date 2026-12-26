"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GridDistortion } from "@/components/grid-distortion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const ACCOUNT_SIGNUP_URL = "https://account.koring.space/auth/sign-up";
const ACCOUNT_LOGIN_URL = "https://account.koring.space/auth/login";

/** 右栏理念条目，自动轮换 */
const PRINCIPLES = [
  {
    title: "为玩家与创作者，构建可靠的工具。",
    body: "工具的价值不在功能多少，而在每一次打开时，它都在那里，稳定地工作。",
  },
  {
    title: "先护人，再讲理。",
    body: "账户、存档与作品是玩家的时间。把它们守好，是我们做一切功能的前提。",
  },
  {
    title: "能止争，就不争。",
    body: "来源清楚，归属明白。让创作者的作品以自己的名字被看见。",
  },
  {
    title: "无愧于心，尽力而为。",
    body: "一步一步做，一版一版改。不取巧，不糊弄，把小事做到化境。",
  },
];

export function AccountSignupForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [principle, setPrinciple] = useState(0);
  const nicknameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setPrinciple((p) => (p + 1) % PRINCIPLES.length), 4500);
    return () => clearInterval(id);
  }, []);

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
      <div className="mx-auto grid min-h-[calc(100svh-64px)] max-w-6xl lg:grid-cols-2">
        {/* 左：表单 */}
        <section className="flex items-center px-5 py-14 sm:px-10 lg:px-14">
          <div className="w-full max-w-sm">
            {step === 1 ? (
              <>
                <h1 className="font-display text-4xl font-semibold tracking-tight">
                  Hello, Welcome!
                </h1>
                <p className="mt-3 text-[15px] text-muted-foreground">输入您的邮箱以继续</p>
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
                    className="h-12 rounded-lg px-4 text-[15px] shadow-none"
                  />
                  {error ? <p className="text-xs text-destructive">{error}</p> : null}
                  <Button type="submit" className="h-12 w-full rounded-lg text-[15px] font-semibold">
                    注册
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
                <p className="mt-6 text-sm text-muted-foreground">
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
                <h1 className="font-display text-4xl font-semibold tracking-tight">设置一个昵称</h1>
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
                    className="h-12 rounded-lg px-4 text-[15px] shadow-none"
                  />
                  {error ? <p className="text-xs text-destructive">{error}</p> : null}
                  <Button type="submit" className="h-12 w-full rounded-lg text-[15px] font-semibold">
                    完成
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              </>
            )}
          </div>
        </section>

        {/* 右：理念 + Grid Distortion 背景 */}
        <section className="relative hidden overflow-hidden lg:block" aria-label="Koring 理念">
          <GridDistortion
            imageSrc="/screenshots/launcher-home.png"
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-10 text-white">
            <p className="text-xs tracking-[0.2em] text-white/70">KORING TEAM</p>
            <div className="relative mt-3 min-h-32">
              {PRINCIPLES.map((item, i) => (
                <div
                  key={item.title}
                  aria-hidden={i !== principle}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700",
                    i === principle ? "opacity-100" : "pointer-events-none opacity-0",
                  )}
                >
                  <h2 className="font-display text-3xl font-semibold leading-snug">{item.title}</h2>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/80">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              {PRINCIPLES.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`理念 ${i + 1}`}
                  onClick={() => setPrinciple(i)}
                  className={cn(
                    "h-1 rounded-full transition-all duration-500",
                    i === principle ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70",
                  )}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

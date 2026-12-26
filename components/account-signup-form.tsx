"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import GradientASCII from "@/components/gradient-ascii";
import TechText from "@/components/tech-text";

const ACCOUNT_SIGNUP_URL = "https://account.koring.space/auth/sign-up";
const ACCOUNT_LOGIN_URL = "https://account.koring.space/auth/login";

// 与全站一致的控件样式：rounded-full 药丸形、发丝边框、中性色（同顶栏/CTA 按钮与站内搜索框）
const INPUT_CLASS =
  "h-auto rounded-full border-white/25 bg-white/10 px-5 py-3 text-sm text-white shadow-none backdrop-blur transition-colors placeholder:text-white/50 focus-visible:border-white focus-visible:ring-0";
const BUTTON_CLASS =
  "h-auto w-full rounded-full bg-white px-6 py-3 text-sm text-black transition-transform duration-300 hover:scale-[1.03] hover:bg-white active:scale-[0.98]";

/**
 * 排版：窄栏居左、标题/标签/输入/按钮全部左对齐、
 * 标签在输入框上方、细分隔线、底部小字链接。颜色与字体保持全站中性白灰 + 方圆体。
 * 动画：入场逐项淡入上移、两步滑动过渡、GradientASCII 背景。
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
      <div className="relative flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden bg-[#04060f] py-20 text-white">
        <div className="absolute inset-0" aria-hidden>
          <GradientASCII
            colors={["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"]}
            shape="horizon"
            characters=" =+xX0S8#@"
            cellSize={18}
            density={0.8}
            glyphOpacity={0.85}
            glow={0.2}
            depthOfField={0}
            flicker={0.2}
            softness={0.5}
            scale={1}
            flow={0.5}
            speed={1}
            gradientOpacity={0.9}
            grain={0.08}
            variation={0}
            mouseInteraction
            scrambleRadius={0.1}
            clickEffect="wave"
            intro
            lightMode={false}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" aria-hidden />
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

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[380px_minmax(0,1fr)]">
        {/* 左：居左窄栏表单 */}
        <div>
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
              <p {...rise(110)} className="signup-rise mt-4 text-[15px] text-white/70">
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
                  <p className="text-left text-xs text-red-300">{error}</p>
                ) : null}
                <div {...rise(330)}>
                <Button type="submit" className={BUTTON_CLASS}>
                  注册
                  <ArrowRight className="h-4 w-4" />
                </Button>
                </div>
              </form>

              <div {...rise(440)}>
              <div className="my-8 h-px bg-white/20" aria-hidden />
              <p className="text-sm text-white/70">
                已有帐户？
                <Link
                  href={ACCOUNT_LOGIN_URL}
                  className="ml-1 font-medium text-white underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400"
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
              <p className="mt-4 text-[15px] text-white/70">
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
                  <p className="text-left text-xs text-red-300">{error}</p>
                ) : null}
                <Button type="submit" className={BUTTON_CLASS}>
                  完成
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div className="my-8 h-px bg-white/20" aria-hidden />

              <button
                type="button"
                onClick={() => {
                  setDirection(-1);
                  setStep(1);
                  setError(null);
                }}
                className="inline-flex items-center gap-1 text-sm text-white/70 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                {email.trim()}
              </button>
            </>
          )}
          </div>
        </section>

        {/* 底部小字 */}
        <p {...rise(550)} className="signup-rise mt-16 text-xs text-white/70">
          Koring Account · Koring Team
        </p>
        </div>

        {/* 右：首页 hero 文字，TechText 渲染（移动端隐藏不挤表单） */}
        <div className="relative hidden text-white lg:block" aria-hidden={false}>
          <div className="relative h-[150px] w-full">
            <TechText
              text="为玩家与创作者"
              fontWeight={400}
              fontSize={96}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={6}
              intro="metrics"
              introDuration={2.8}
              clickKick
              guides
              fontFamily="'Alimama FangYuanTi VF-SemiBold-Square', 'PingFang SC', 'Microsoft YaHei', sans-serif"
              letterSpacing={-0.03}
              accentColor="#a5d8ff"
              reach={200}
              softness={0.7}
              lineStyle="solid"
              strokeWidth={1.25}
              speed={1}
              bounce={0.75}
              selection
              labels
              color="#ffffff"
              align="left"
              draggable
              sweep
            />
          </div>
          <div className="relative h-[150px] w-full">
            <TechText
              text="构建可靠的工具。"
              fontWeight={400}
              fontSize={96}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={6}
              intro="metrics"
              introDuration={2.8}
              clickKick
              guides
              fontFamily="'Alimama FangYuanTi VF-SemiBold-Square', 'PingFang SC', 'Microsoft YaHei', sans-serif"
              letterSpacing={-0.03}
              accentColor="#a5d8ff"
              reach={200}
              softness={0.7}
              lineStyle="solid"
              strokeWidth={1.25}
              speed={1}
              bounce={0.75}
              selection
              labels
              color="#ffffff"
              align="left"
              draggable
              sweep
            />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

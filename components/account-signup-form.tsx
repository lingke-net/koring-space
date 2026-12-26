"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const ACCOUNT_SIGNUP_URL = "https://account.koring.space/auth/sign-up";

function buildSignupUrl(nickname: string, email: string): string {
  const url = new URL(ACCOUNT_SIGNUP_URL);
  url.searchParams.set("nickname", nickname.trim());
  url.searchParams.set("email", email.trim());
  return url.toString();
}

export function AccountSignupForm() {
  const [step, setStep] = useState<"email" | "nickname">("email");
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (step === "email") {
      const trimmedEmail = email.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        setError("请输入有效的邮箱地址");
        return;
      }

      setEmail(trimmedEmail);
      setError(null);
      setStep("nickname");
      return;
    }

    const trimmedNickname = nickname.trim();
    if (!trimmedNickname) {
      setError("请输入昵称");
      return;
    }

    window.location.assign(buildSignupUrl(trimmedNickname, email));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-9">
      {step === "email" ? (
        <div className="space-y-2">
          <label htmlFor="signup-email" className="text-sm font-medium">
            邮箱
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            autoFocus
            required
            placeholder="you@example.com"
            value={email}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "signup-error" : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
            className="h-14 w-full rounded-xl border border-border bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/20 dark:focus-visible:border-blue-400 dark:focus-visible:ring-blue-400/20"
          />
          {error ? (
            <p id="signup-error" role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            className="group mt-4 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-5 text-base font-semibold text-background transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 active:scale-[0.99]"
          >
            注册
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => {
              setError(null);
              setStep("email");
            }}
            className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ArrowLeft className="size-4" />
            返回邮箱
          </button>
          <label htmlFor="signup-nickname" className="text-sm font-medium">
            昵称
          </label>
          <input
            id="signup-nickname"
            name="nickname"
            type="text"
            autoComplete="nickname"
            autoFocus
            maxLength={32}
            required
            placeholder="输入您想使用的昵称"
            value={nickname}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "signup-error" : undefined}
            onChange={(event) => {
              setNickname(event.target.value);
              if (error) setError(null);
            }}
            className="h-14 w-full rounded-xl border border-border bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/20 dark:focus-visible:border-blue-400 dark:focus-visible:ring-blue-400/20"
          />
          {error ? (
            <p id="signup-error" role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            className="group mt-4 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-5 text-base font-semibold text-background transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 active:scale-[0.99]"
          >
            完成
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        已有帐户？
        {" "}
        <Link
          href="https://account.koring.space/auth/login"
          className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
        >
          登录
        </Link>
      </p>
    </form>
  );
}

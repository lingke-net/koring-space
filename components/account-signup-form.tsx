"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, UserRound, UserPlus } from "lucide-react";
import { Eyebrow } from "@/components/showcase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** 注册页地址（Koring Account 独立站点） */
const ACCOUNT_SIGNUP_URL = "https://account.koring.space/auth/sign-up";

function buildSignupUrl(nickname: string, email: string): string {
  const url = new URL(ACCOUNT_SIGNUP_URL);
  const params = new URLSearchParams();
  const trimmedNickname = nickname.trim();
  const trimmedEmail = email.trim();
  if (trimmedNickname) params.set("nickname", trimmedNickname);
  if (trimmedEmail) params.set("email", trimmedEmail);
  const query = params.toString();
  return query ? `${url.toString()}?${query}` : url.toString();
}

export function AccountSignupForm({ className }: React.ComponentProps<"form">) {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("请输入有效的邮箱地址");
      return;
    }
    setError(null);
    window.location.href = buildSignupUrl(nickname, trimmedEmail);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.22)] sm:p-8">
      <Eyebrow>账户注册</Eyebrow>
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">先设置你的账户信息</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        填写昵称与邮箱后前往 Koring Account 注册页，完成密码设置、人机验证与邮箱验证。
      </p>

      <form className={className} onSubmit={handleSubmit}>
        <div className="mt-7 space-y-5">
          <div className="space-y-2">
            <label htmlFor="signup-nickname" className="text-sm font-medium text-foreground">
              昵称
            </label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="signup-nickname"
                type="text"
                autoComplete="nickname"
                maxLength={32}
                placeholder="对外显示的名字"
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                className="h-12 rounded-xl border-border bg-background pl-10 pr-4 text-[15px] shadow-none"
              />
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              昵称仅供展示，可以重复，也可以稍后在账户设置中修改。
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="signup-email" className="text-sm font-medium text-foreground">
              邮箱
            </label>
            <Input
              id="signup-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-invalid={error ? true : undefined}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError(null);
              }}
              className="h-12 rounded-xl border-border bg-background px-4 text-[15px] shadow-none"
            />
            {error ? <p className="text-xs text-destructive">{error}</p> : null}
            <p className="text-xs leading-relaxed text-muted-foreground">
              邮箱用于登录与安全验证，注册页会自动填入并锁定为只读。
            </p>
          </div>

          <Button
            type="submit"
            className="h-12 w-full rounded-xl text-[15px] font-semibold shadow-[0_8px_24px_-12px_rgba(37,99,235,0.55)]"
          >
            <UserPlus className="h-4 w-4" />
            前往注册
            <ArrowUpRight className="h-4 w-4" />
          </Button>

          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            点击「前往注册」即表示你已阅读并同意 Koring Account
            的服务条款与隐私政策。
          </p>
        </div>
      </form>
    </div>
  );
}

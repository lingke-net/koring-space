import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Mail, ShieldCheck, UserRound } from "lucide-react";
import { AccountSignupForm } from "@/components/account-signup-form";
import { Eyebrow } from "@/components/showcase";
import { Reveal, Rise } from "@/components/reveal";

export const metadata: Metadata = {
  title: "创建 Koring Account · Koring Team",
  description: "使用邮箱注册 Koring Account，同步游戏账户、存档与个性化设置。",
};

const steps = [
  { icon: Mail, title: "填写邮箱", desc: "邮箱将与你的 Koring Account 绑定，用于登录与安全验证。" },
  { icon: UserRound, title: "设置昵称", desc: "昵称仅用于展示，可以稍后在账户设置中修改。" },
  { icon: ShieldCheck, title: "验证邮箱", desc: "前往注册页完成人机验证并设置密码，随后查收验证邮件。" },
];

export default function AccountSignupPage() {
  return (
    <div className="pb-24 pt-10 md:pt-14">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 xl:col-span-7">
          <Rise>
            <Eyebrow>Koring Account</Eyebrow>
          </Rise>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.12] tracking-tight">
            创建你的 Koring Account
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            设置昵称并填写邮箱，我们会带你前往 Koring Account 注册页完成注册。
          </p>

          <ul className="mt-10 space-y-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={0.08 * index}>
                  <li className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-blue-600 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold">
                        <span className="mr-2 font-mono text-xs text-blue-600 dark:text-blue-400">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {step.title}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">{step.desc}</p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              已有 Koring Account？
            </span>
            <Link
              href="https://account.koring.space/auth/login"
              className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400"
            >
              前往登录
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-5">
          <Rise delay={0.1}>
            <AccountSignupForm />
          </Rise>
        </div>
      </div>
    </div>
  );
}

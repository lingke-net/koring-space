import type { Metadata } from "next";
import { AccountSignupForm } from "@/components/account-signup-form";

export const metadata: Metadata = {
  title: "创建 Koring Account · Koring Team",
  description: "输入邮箱，创建你的 Koring Account。",
};

export default function AccountSignupPage() {
  return <AccountSignupForm />;
}

import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/legal-document-page";

export const metadata: Metadata = {
  title: "Koring Team 产品用户协议 — Koring Team",
  description: "使用 Koring Launcher 及相关服务前请阅读本协议。",
};

export const revalidate = 60;

export default function TermsPage() {
  return <LegalDocumentPage type="terms" />;
}

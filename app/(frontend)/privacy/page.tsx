import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/legal-document-page";

export const metadata: Metadata = {
  title: "隐私条款 — Koring Team",
  description: "Koring Account 与 Koring Launcher 如何处理您的个人信息。",
};

export const revalidate = 60;

export default function PrivacyPage() {
  return <LegalDocumentPage type="privacy" />;
}

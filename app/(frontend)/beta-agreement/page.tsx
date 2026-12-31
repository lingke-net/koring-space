import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/legal-document-page";

export const metadata: Metadata = {
  title: "Koring APP Beta 测试协议 — Koring Team",
  description: "Koring Launcher Beta 与 Testing 测试项目的测试目的、风险、反馈与保密义务。",
};

export const revalidate = 60;

export default function BetaAgreementPage() {
  return <LegalDocumentPage type="beta" />;
}

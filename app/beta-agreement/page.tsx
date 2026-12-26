import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Koring APP Beta 测试协议 — Koring Team",
  description: "Koring Launcher Beta 测试的测试目的、风险、反馈与保密义务。",
};

export default function BetaAgreementPage() {
  return (
    <LegalPage
      eyebrow="守则"
      title="Koring APP Beta 测试协议"
      meta="更新日期：2026年6月23日"
      intro="感谢您参与 Koring Launcher Beta 测试！在参与测试前，请您仔细阅读本协议。"
      sections={[
        { title: "测试目的", body: [
          "1.1 Beta 测试旨在收集用户反馈，发现并修复软件中的问题，提升产品质量。",
          "1.2 Beta 版本可能包含尚未完善的功能和未修复的 Bug。",
        ]},
        { title: "测试风险", body: [
          "2.1 Beta 版本不稳定，可能导致数据丢失或游戏异常。",
          "2.2 您应自行备份重要数据，我们不对 Beta 测试期间的数据丢失负责。",
          "2.3 Beta 版本可能与某些模组或配置不兼容。",
        ]},
        { title: "反馈义务", body: [
          "3.1 您同意在使用 Beta 版本期间，如发现问题及时向我们反馈。",
          "3.2 您的反馈将帮助我们改进产品，我们可能会在产品中引用您的反馈内容。",
        ]},
        { title: "保密义务", body: [
          "4.1 您不得公开传播 Beta 版本的截图、视频或未公开的功能信息。",
          "4.2 未经授权，您不得将 Beta 版本分享给他人。",
        ]},
        { title: "协议终止", body: [
          "5.1 我们有权随时终止 Beta 测试项目。",
          "5.2 您可以随时退出 Beta 测试计划。",
        ]},
        { title: "联系方式", body: [
          "如您对本协议有任何疑问，请联系我们：邮箱：koring-app-beta@lenjing.email",
        ]},
      ]}
    />
  );
}

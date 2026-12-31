import type { Metadata } from "next";
import { CreatorsPage } from "@/components/for-creators/creators-page";

export const metadata: Metadata = {
  title: "为创作者 — Koring Team",
  description:
    "把作品做出来，也让它被看见。创作工具、工作流程、MCDA 名录出处机制与创作者支持，逐项可查。",
};

/**
 * 「为创作者」—— 工作台/编辑部式编排：规格条页眉 → 左粘性目录 +
 * 右长内容（工具规格表、流程轨道、名录规格框、支持清单）。
 * 与玩家页结构完全不同，不复用首页组件。
 */
export default function ForCreatorsPage() {
  return <CreatorsPage />;
}

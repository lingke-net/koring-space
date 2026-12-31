import type { Metadata } from "next";
import { PlayersPage } from "@/components/for-players/players-page";

export const metadata: Metadata = {
  title: "为玩家 — Koring Team",
  description:
    "玩得省心，时间留给游戏。Koring Launcher 把安装、启动与排错收进一处，3 个平台、4 种加载器、20 条崩溃规则。",
};

/**
 * 「为玩家」—— Apple 环境页式编排：超大宣言 → 整幅界面图与图注 →
 * 章节大标题 + 大数字统计 → 功能大图卡 → 分类索引 → 资源链接。
 * 不复用首页组件，动画为本页专属的缩放落定。
 */
export default function ForPlayersPage() {
  return <PlayersPage />;
}

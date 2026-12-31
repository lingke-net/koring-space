import type { Metadata } from "next";
import { PrinciplesPage } from "@/components/principles/principles-page";

export const metadata: Metadata = {
  title: "责任与原则 — Koring Team",
  description: "Koring Team 对玩家、创作者与社区承担的责任，以及我们做事的原则。",
};

export default function Page() {
  return <PrinciplesPage />;
}

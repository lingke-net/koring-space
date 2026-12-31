import { createHash } from "crypto";

import config from "@payload-config";
import { getPayload } from "payload";

import type { LegalDocument } from "@/payload-types";
import type { LegalSection } from "@/components/legal-page";
import type { LegalType } from "@/lib/legal-fallback";

export type { LegalType };

export function isLegalType(value: string): value is LegalType {
  return value === "terms" || value === "privacy" || value === "beta";
}

/** 取某类型最新已发布版本（publishedAt 倒序第一篇）；无则 null。 */
export async function getLatestLegalDocument(
  type: LegalType,
): Promise<LegalDocument | null> {
  if (!process.env.DATABASE_URI) return null;
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "legal-documents",
      where: {
        and: [
          { type: { equals: type } },
          { _status: { equals: "published" } },
        ],
      },
      sort: "-publishedAt",
      limit: 1,
      depth: 0,
      overrideAccess: false,
    });
    return result.docs[0] ?? null;
  } catch (error) {
    console.error("[legal] 读取协议失败，回退静态文本：", error);
    return null;
  }
}

type LexicalNode = {
  type?: string;
  text?: string;
  children?: LexicalNode[];
  listType?: string;
  tag?: string;
};

function nodeText(node: LexicalNode): string {
  if (typeof node.text === "string") return node.text;
  if (node.type === "linebreak") return "\n";
  return (node.children ?? []).map(nodeText).join("");
}

function blockText(node: LexicalNode): string {
  if (node.type === "list") {
    return (node.children ?? [])
      .map((item, i) =>
        node.listType === "number"
          ? `${i + 1}. ${nodeText(item).trim()}`
          : `- ${nodeText(item).trim()}`,
      )
      .join("\n");
  }
  if (node.type === "quote") {
    return nodeText(node)
      .trim()
      .split("\n")
      .map((line) => `> ${line}`)
      .join("\n");
  }
  return nodeText(node).trim();
}

/** Lexical 正文转纯文本：块之间空行分隔，列表逐行。 */
export function lexicalToPlainText(body: unknown): string {
  const root = (body as { root?: LexicalNode } | null)?.root;
  if (!root?.children) return "";
  return root.children
    .map(blockText)
    .filter((text) => text.length > 0)
    .join("\n\n");
}

export function md5Hex(text: string): string {
  return createHash("md5").update(text, "utf8").digest("hex");
}

/** 静态章节转 Lexical JSON（种子脚本用）：章节标题 h2 + 段落。 */
export function sectionsToLexical(intro: string, sections: LegalSection[]) {
  const textNode = (text: string) => ({
    type: "text",
    text,
    format: 0,
    style: "",
    mode: "normal",
    detail: 0,
    version: 1,
  });
  const paragraph = (text: string) => ({
    type: "paragraph",
    children: [textNode(text)],
    direction: "ltr",
    format: "",
    indent: 0,
    textFormat: 0,
    version: 1,
  });
  const heading = (text: string) => ({
    type: "heading",
    tag: "h2",
    children: [textNode(text)],
    direction: "ltr",
    format: "",
    indent: 0,
    version: 1,
  });
  const children: { [k: string]: unknown; type: string; version: number }[] = [];
  if (intro) children.push(paragraph(intro));
  for (const section of sections) {
    children.push(heading(section.title));
    for (const p of section.body) children.push(paragraph(p));
  }
  return {
    root: {
      type: "root",
      children,
      direction: "ltr" as const,
      format: "" as const,
      indent: 0,
      version: 1,
    },
  };
}


import { NextResponse } from "next/server";

import {
  getLatestLegalDocument,
  isLegalType,
  lexicalToPlainText,
  md5Hex,
} from "@/lib/legal";

/**
 * 无需鉴权的协议纯文本接口：
 * GET /api/legal/terms | /api/legal/privacy | /api/legal/beta
 * 返回最新已发布版本的标题、版本号、发布日期、纯文本与文本 MD5。
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ type: string }> },
) {
  const { type } = await params;
  if (!isLegalType(type)) {
    return NextResponse.json(
      { error: "unknown legal document type" },
      { status: 404 },
    );
  }

  const doc = await getLatestLegalDocument(type);
  if (!doc) {
    return NextResponse.json(
      { error: "no published version" },
      { status: 404 },
    );
  }

  const bodyText = lexicalToPlainText(doc.body);
  const text = doc.intro ? `${doc.intro}\n\n${bodyText}` : bodyText;
  return NextResponse.json(
    {
      type,
      title: doc.title,
      version: doc.version ?? null,
      publishedAt: new Date(doc.publishedAt).toISOString(),
      md5: md5Hex(text),
      text,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300",
      },
    },
  );
}

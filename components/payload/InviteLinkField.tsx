"use client";

import React, { useEffect, useRef, useState } from "react";
import { TextInput, useField } from "@payloadcms/ui";
import type {
  DefaultCellComponentProps,
  TextFieldClientProps,
} from "payload";

/**
 * Testing 邀请链接后台组件：
 * - 编辑页 token 字段：生成/重新生成 token，常显完整邀请链接 + 复制按钮
 * - 列表页 token 列：截断显示链接 + 复制按钮
 * 域名取当前站点 origin，本地与生产自动适配。
 */

function inviteUrl(token: string): string {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}/testing/invite/${token}`;
}

function randomToken(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }
}

const buttonStyle: React.CSSProperties = {
  padding: "6px 14px",
  borderRadius: 999,
  border: "1px solid var(--theme-elevation-200)",
  background: "var(--theme-elevation-50)",
  color: "var(--theme-text)",
  fontSize: 13,
  cursor: "pointer",
  whiteSpace: "nowrap",
};

function CopyButton({ token, compact = false }: { token: string; compact?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <button
      type="button"
      style={compact ? { ...buttonStyle, padding: "2px 10px", fontSize: 12 } : buttonStyle}
      onClick={async (event) => {
        event.preventDefault();
        event.stopPropagation();
        const ok = await copyText(inviteUrl(token));
        setState(ok ? "copied" : "failed");
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setState("idle"), 2000);
      }}
    >
      {state === "copied" ? "已复制" : state === "failed" ? "复制失败" : "复制链接"}
    </button>
  );
}

/** 编辑页：token 输入 + 生成按钮 + 完整链接常显与复制 */
export const InviteTokenField: React.FC<TextFieldClientProps> = (props) => {
  const { path, field } = props;
  const { value, setValue } = useField<string>({ path });
  const token = typeof value === "string" ? value.trim() : "";

  return (
    <div style={{ marginBottom: 20 }}>
      <TextInput
        path={path}
        label={field.label ?? "Token"}
        value={value ?? ""}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
          setValue(event.target.value)
        }
        placeholder="留空保存时自动生成，或点下方「生成链接」"
        description="邀请链接的唯一标识。生成后保存，链接即可使用；重新生成会使旧链接失效。"
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap",
          marginTop: 10,
        }}
      >
        <button
          type="button"
          style={buttonStyle}
          onClick={() => setValue(randomToken())}
        >
          {token ? "重新生成链接" : "生成链接"}
        </button>
        {token ? <CopyButton token={token} /> : null}
      </div>
      {token ? (
        <p
          style={{
            marginTop: 10,
            fontSize: 13,
            wordBreak: "break-all",
            color: "var(--theme-text)",
          }}
        >
          邀请链接：
          <a
            href={inviteUrl(token)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--theme-success-500, #2563eb)" }}
          >
            {inviteUrl(token)}
          </a>
        </p>
      ) : null}
    </div>
  );
};

/** 列表页：token 列显示截断链接 + 复制按钮 */
export const InviteLinkCell: React.FC<DefaultCellComponentProps> = ({
  cellData,
}) => {
  const token = typeof cellData === "string" ? cellData : "";
  if (!token) return <span>—</span>;
  const url = inviteUrl(token);
  return (
    <span
      style={{ display: "inline-flex", alignItems: "center", gap: 8, maxWidth: 340 }}
      onClick={(event) => event.stopPropagation()}
    >
      <span
        title={url}
        style={{
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          fontSize: 12,
        }}
      >
        {url}
      </span>
      <CopyButton token={token} compact />
    </span>
  );
};

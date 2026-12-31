/** Banner 纯工具（客户端可用，不含服务端依赖）。 */

const NAMED_COLORS = new Set([
  "black", "white", "red", "green", "blue", "gray", "grey", "transparent",
]);

/** 只接受 #hex / rgb() / rgba() / hsl() / 常用命名色，非法回退默认，防样式注入。 */
export function safeColor(value: string | null | undefined, fallback: string): string {
  if (!value) return fallback;
  const v = value.trim().toLowerCase();
  if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(v)) return v;
  if (/^(?:rgb|rgba|hsl|hsla)\([\d\s.,%/]+\)$/.test(v)) return v;
  if (NAMED_COLORS.has(v)) return v;
  return fallback;
}

export function bannerCookieName(cookieId: string | null | undefined): string {
  const id = (cookieId || "default").replace(/[^a-zA-Z0-9_-]/g, "-");
  return `koring-banner-${id}`;
}

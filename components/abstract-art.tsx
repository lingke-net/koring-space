/**
 * 自制抽象图形：几何块面与弧线，营造 anthropic 式抽象版式氛围。
 * 纯 SVG、无外部资产；中性灰阶 + 品牌蓝点缀，深浅色均可读。
 */
export function AbstractArt({ variant = "arcs" }: { variant?: "arcs" | "blocks" }) {
  if (variant === "blocks") {
    return (
      <svg viewBox="0 0 640 420" role="img" aria-label="抽象几何图形" className="h-auto w-full">
        <rect width="640" height="420" rx="12" className="fill-neutral-100 dark:fill-neutral-900" />
        <rect x="64" y="64" width="180" height="180" rx="8" className="fill-neutral-900 dark:fill-neutral-100" />
        <circle cx="420" cy="154" r="90" className="fill-blue-600" />
        <path d="M64 356 L244 244 L424 356 Z" className="fill-neutral-300 dark:fill-neutral-700" />
        <rect x="452" y="272" width="124" height="84" rx="8" className="fill-none stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="2" />
        <circle cx="514" cy="314" r="22" className="fill-neutral-900 dark:fill-neutral-100" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label="抽象几何图形" className="h-auto w-full">
      <rect width="640" height="420" rx="12" className="fill-neutral-100 dark:fill-neutral-900" />
      <path d="M-40 420 A 300 300 0 0 1 560 420 Z" className="fill-neutral-200 dark:fill-neutral-800" />
      <path d="M60 420 A 220 220 0 0 1 500 420 Z" className="fill-neutral-300 dark:fill-neutral-700" />
      <circle cx="430" cy="130" r="64" className="fill-blue-600" />
      <rect x="84" y="72" width="120" height="120" rx="8" className="fill-none stroke-neutral-900 dark:stroke-neutral-100" strokeWidth="2" />
      <line x1="84" y1="132" x2="204" y2="132" className="stroke-neutral-900 dark:stroke-neutral-100" strokeWidth="2" />
    </svg>
  );
}

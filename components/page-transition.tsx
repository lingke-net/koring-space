"use client";

import { usePathname } from "next/navigation";

/**
 * 页面切换动画：只动主内容区，顶栏/页脚/Banner 在 layout 层常驻。
 * 以 pathname 为 key 让新页面挂载时播放 CSS 淡入上移（globals.css .page-enter），
 * 不延迟切换、不保留旧内容，避免切换卡顿与空白。
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}

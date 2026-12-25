"use client";

/**
 * Claude 式顶栏：静止时融入纸面，滚动后毛玻璃 + 细边框浮起。
 * 左 logo、中链接、右账户按钮与主题切换；移动端折叠为展开面板。
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { EASE } from "@/components/reveal";
import { cn } from "@/lib/utils";

const links = [
  { label: "Koring Launcher", href: "/launcher" },
  { label: "下载中心", href: "/launcher/download" },
  { label: "Sanshe Play", href: "https://docs.play.lenjing.work", external: true },
  { label: "社区", href: "https://community.koring.space/", external: true },
  { label: "GitHub", href: "https://github.com/lingke-net", external: true },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cycleTheme = () => {
    if (theme === "system") setTheme("dark");
    else if (theme === "dark") setTheme("light");
    else setTheme("system");
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-display text-xl tracking-tight" onClick={() => setOpen(false)}>
          Koring Team<span className="text-[#366EFA]">.</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="主导航">
          {links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-slide text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.label}
                href={l.href}
                className="link-slide text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://account.koring.space"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-foreground px-4 py-2 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
          >
            Koring 账户
          </a>
          <button
            type="button"
            onClick={cycleTheme}
            aria-label="切换主题"
            title={`当前主题：${theme === "system" ? "跟随系统" : theme === "dark" ? "深色" : "浅色"}`}
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {resolvedTheme === "dark" ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden md:hidden"
            aria-label="移动端导航"
          >
            <div className="space-y-1 px-5 pb-5">
              {links.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 + i * 0.05, ease: EASE }}
                >
                  {l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl px-3 py-3 font-display text-lg hover:bg-secondary"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                      <ArrowUpRight className="size-4 text-muted-foreground" />
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      className="flex items-center justify-between rounded-xl px-3 py-3 font-display text-lg hover:bg-secondary"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                      <ArrowUpRight className="size-4 text-muted-foreground" />
                    </Link>
                  )}
                </motion.div>
              ))}
              <a
                href="https://account.koring.space"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center rounded-full bg-foreground px-4 py-3 text-sm text-background"
              >
                Koring 账户
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export { Header };

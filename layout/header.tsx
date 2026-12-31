"use client";

/**
 * Anthropic 式顶栏：左 logo、中类别（产品 / 守则 / 我们）展开菜单、
 * 右端「试试 Launcher」按钮。桌面 hover 或点击类别展开大面板，
 * 移动端折叠为分类手风琴。静止融入纸面，滚动后毛玻璃浮起。
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { EASE } from "@/components/reveal";
import { cn } from "@/lib/utils";
import {
  AccountMenu,
  type AccountUser,
} from "@/components/account/account-menu";

type NavLink = { label: string; desc: string; href: string; external?: boolean };
type NavGroup = { title: string; links: NavLink[] };
type Category = { label: string; intro: string; links: NavLink[]; groups?: NavGroup[]; variant?: "apple" };

const categories: Category[] = [
  {
    label: "产品",
    intro: "为玩家与创作者构建的工具与平台。",
    variant: "apple",
    links: [],
    groups: [
      {
        title: "为玩家",
        links: [
          { label: "Launcher", desc: "跨平台 Minecraft 桌面启动器", href: "/launcher" },
          { label: "Account", desc: "创建与管理 Koring Account", href: "/account-signup" },
        ],
      },
      {
        title: "为创作者",
        links: [
          { label: "SkinEditer", desc: "Minecraft 皮肤编辑器", href: "/for-creators" },
          { label: "ServerFox", desc: "面向 Minecraft 服务器的工具", href: "/projects#serverfox" },
        ],
      },
      {
        title: "围绕服务",
        links: [
          { label: "Community", desc: "产品动态、使用交流与问题反馈", href: "https://community.koring.space/", external: true },
          { label: "Support", desc: "问题、建议，或一份日志", href: "/report" },
        ],
      },
    ],
  },
  {
    label: "守则",
    intro: "我们对玩家、创作者与社区的承诺，写在明处。",
    links: [],
    groups: [
      {
        title: "原则",
        links: [
          { label: "责任与原则", desc: "对谁负责，按什么原则做事", href: "/principles" },
        ],
      },
      {
        title: "协议",
        links: [
          { label: "全部协议", desc: "全部协议与当前版本", href: "/agreements" },
          { label: "用户协议", desc: "使用 Koring 产品的条款", href: "/terms" },
          { label: "BETA 测试协议", desc: "参与 Beta 测试的规则", href: "/beta-agreement" },
        ],
      },
      {
        title: "隐私",
        links: [
          { label: "隐私条款", desc: "个人信息如何收集、使用与保护", href: "/privacy" },
        ],
      },
    ],
  },
  {
    label: "我们",
    intro: "Koring Team 与我们维护的项目。",
    links: [],
    groups: [
      {
        title: "团队",
        links: [
          { label: "关于我们", desc: "我们是谁，在做什么", href: "/about" },
          { label: "为玩家", desc: "我们围绕玩家做了什么", href: "/for-players" },
          { label: "为创作者", desc: "我们围绕创作者做了什么", href: "/for-creators" },
        ],
      },
      {
        title: "项目与动态",
        links: [
          { label: "项目", desc: "工具、平台与创作者支持", href: "/projects" },
          { label: "Newsroom", desc: "团队与产品的最新动态", href: "/newsroom" },
          { label: "Testing", desc: "报名、邀请与公开测试", href: "/testing" },
        ],
      },
      {
        title: "社区与联系",
        links: [
          { label: "MCDA", desc: "Minecraft 中国开发者联盟名录", href: "https://www.mcda.cn", external: true },
          { label: "社区", desc: "产品动态、使用交流与问题反馈", href: "https://community.koring.space/", external: true },
          { label: "Status", desc: "各服务的实时运行状态", href: "https://status.koring.space", external: true },
          { label: "GitHub", desc: "开源代码与协作", href: "https://github.com/lingke-net", external: true },
          { label: "联系", desc: "hi@lenjing.email", href: "mailto:hi@lenjing.email" },
        ],
      },
    ],
  },
];

function NavItem({ link, onNavigate, apple }: { link: NavLink; onNavigate: () => void; apple?: boolean }) {
  const inner = (
    <>
      <span className={apple ? "flex items-center gap-2 font-display text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.08] tracking-tight transition-transform duration-300 group-hover:translate-x-1" : "flex items-center gap-1.5 font-display text-base font-medium tracking-tight"}>
        {link.label}
        {link.external && (
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        )}
      </span>
      {apple ? (
        /* 产品菜单：简介默认收起，hover / 键盘聚焦时平滑展开；移动端直接显示 */
        <span className="grid grid-rows-[1fr] opacity-100 transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] md:grid-rows-[0fr] md:opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-visible:grid-rows-[1fr] md:group-focus-visible:opacity-100">
          <span className="overflow-hidden">
            <span className="block pt-1 text-sm leading-relaxed text-muted-foreground">{link.desc}</span>
          </span>
        </span>
      ) : (
        <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
          {link.desc}
        </span>
      )}
    </>
  );
  const cls = apple ? "group block px-2 py-2.5 outline-none transition-colors" : "group block rounded-xl px-4 py-3 transition-colors hover:bg-secondary";
  return link.external || link.href.startsWith("mailto:") ? (
    <a
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cls}
      onClick={onNavigate}
    >
      {inner}
    </a>
  ) : (
    <Link href={link.href} className={cls} onClick={onNavigate}>
      {inner}
    </Link>
  );
}

function CategoryButton({
  c,
  active,
  setActive,
}: {
  c: Category;
  active: string | null;
  setActive: (v: string | null) => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={active === c.label}
      onMouseEnter={() => setActive(c.label)}
      onClick={() => setActive(active === c.label ? null : c.label)}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-4 py-2 transition-colors",
        active === c.label
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {c.label}
      <ChevronDown
        className={cn(
          "size-3.5 transition-transform duration-300",
          active === c.label && "rotate-180",
        )}
      />
    </button>
  );
}

function Header({ user }: { user: AccountUser | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [morphed, setMorphed] = useState(false);
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [mobileCat, setMobileCat] = useState<string | null>(null);
  const { setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setMorphed(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActive(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [themeMounted, setThemeMounted] = useState(false);
  useEffect(() => setThemeMounted(true), []);
  const isDark = themeMounted && resolvedTheme === "dark";
  const cycleTheme = () => setTheme(isDark ? "light" : "dark");

  const activeCat = categories.find((c) => c.label === active);
  // Support / Testing 有二级顶栏自带账户区，主顶栏不再重复显示 usernav，
  // 已登录时注册按钮也不出现（该处留空，试试 Launcher 保留）。
  const hasSubheader =
    pathname === "/report" ||
    pathname.startsWith("/report/") ||
    pathname === "/testing" ||
    pathname.startsWith("/testing/");
  const showUserNav = Boolean(user) && !hasSubheader;

  return (
    <header
      className={cn(
        "fixed inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open || active
          ? "border-b border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      )}
      style={{ top: "var(--koring-banner-h, 0px)" }}
      onMouseLeave={() => setActive(null)}
    >
      <div className="relative mx-auto h-16 w-full max-w-6xl px-5 sm:px-8">
        {/* Logo：初始在左；向下滚动后移到中间，字母 o 放大成为标记，
            其余字母收起淡出。过渡 700ms 长尾缓动，reduceMotion 时直接切换。 */}
        <Link
          href="/"
          aria-label="Koring Team 首页"
          className={cn(
            "absolute top-1/2 flex -translate-y-1/2 items-baseline font-display text-xl font-bold tracking-tight",
            reduceMotion ? "" : "transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
            "left-1/2 -translate-x-1/2",
          )}
          onClick={(e) => {
            setOpen(false);
            setActive(null);
            // 仅首页且不在顶部：点击 logo 圆平滑滚回顶部，不做路由跳转
            if (pathname === "/" && window.scrollY > 4) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            }
          }}
        >
          <span className={cn("overflow-hidden whitespace-nowrap", reduceMotion ? "" : "transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]", morphed ? "max-w-0 opacity-0" : "max-w-8 opacity-100")}>K</span>
          <svg
            viewBox="0 0 40 40"
            aria-hidden="true"
            className={cn(
              "inline-block shrink-0 origin-center align-baseline",
              reduceMotion ? "" : "transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
              morphed ? "h-9 w-9 translate-y-[2px] self-center" : "mx-[0.03em] h-[0.52em] w-[0.52em] translate-y-[0.015em]",
            )}
          >
            <circle cx="20" cy="20" r="15" fill="none" stroke={morphed ? "#366EFA" : "currentColor"} strokeWidth={morphed ? 8 : 9} className={reduceMotion ? "" : "transition-all duration-700"} />
          </svg>
          <span className={cn("overflow-hidden whitespace-nowrap", reduceMotion ? "" : "transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]", morphed ? "max-w-0 opacity-0" : "max-w-40 opacity-100")}>
            ring Team<span className="text-[#366EFA]">.</span>
          </span>
        </Link>

        {/* 手机端：左侧「注册 Account」入口（桌面端在右端按钮组）；已登录时隐藏 */}
        {!user && (
        <Link
          href="/account-signup"
          className="absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-[13px] transition-colors duration-300 hover:border-foreground/30 sm:left-5 md:hidden"
          onClick={() => {
            setOpen(false);
            setActive(null);
          }}
        >
          注册 Account
        </Link>
        )}

        {/* 左侧菜单：产品 / 守则 / 我们 */}
        <nav
          aria-label="主导航左"
          className={cn(
            "absolute left-5 top-1/2 hidden -translate-y-1/2 items-center gap-2 text-sm sm:left-8 md:flex",
            reduceMotion ? "" : "transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
            "translate-x-0 opacity-100",
          )}
        >
          {categories.map((c) => (
            <CategoryButton key={c.label} c={c} active={active} setActive={setActive} />
          ))}
        </nav>

        {/* 右侧：双按钮 + 主题/移动菜单 */}
        <div className="absolute right-5 top-1/2 flex -translate-y-1/2 items-center gap-2 sm:right-8">
          {showUserNav && user ? (
            <AccountMenu
              user={user}
              loginNext={pathname}
              showMyTesting
              signOutLabel="退出登录"
              hideName
            />
          ) : !user ? (
            <Link
              href="/account-signup"
              className="hidden rounded-full border border-border bg-card px-4 py-2 text-sm transition-colors duration-300 hover:border-foreground/30 lg:inline-flex"
              onClick={() => setActive(null)}
            >
              注册 Account
            </Link>
          ) : null}
          <Link
            href="/launcher/download"
            className="hidden rounded-full bg-foreground px-4 py-2 text-sm text-background transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
            onClick={() => setActive(null)}
          >
            试试 Launcher
          </Link>
          <button
            type="button"
            onClick={cycleTheme}
            aria-label="切换主题"
            title={themeMounted ? `当前主题：${isDark ? "深色" : "浅色"}` : "切换主题"}
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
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

      {/* 桌面展开菜单 */}
      <AnimatePresence>
        {activeCat && (
          <motion.div
            key={activeCat.label}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="hidden overflow-hidden md:block"
          >
            <div className="mx-auto grid w-full max-w-6xl grid-cols-12 gap-10 px-5 pb-10 pt-4 sm:px-8">
              {/* 产品菜单不要标题+副标题，只留分组与产品列表 */}
              {activeCat.variant !== "apple" && (
                <div className="col-span-4">
                  <p className="font-display text-2xl tracking-tight">{activeCat.label}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    {activeCat.intro}
                  </p>
                </div>
              )}
              {activeCat.groups ? (
                <div className={activeCat.variant === "apple" ? "col-span-12 max-w-xl" : "col-span-8 grid grid-cols-3 gap-x-10"}>
                  {activeCat.groups.map((g, gi) => (
                    <motion.div
                      key={g.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.04 + gi * 0.06, ease: EASE }}
                      className={activeCat.variant === "apple" && gi > 0 ? "mt-7" : undefined}
                    >
                      <p className={cn("pb-1 text-xs font-medium tracking-widest text-muted-foreground", activeCat.variant === "apple" ? "px-2" : "px-4 pb-2")}>{g.title}</p>
                      {g.links.map((l) => (
                        <NavItem key={l.label} link={l} apple={activeCat.variant === "apple"} onNavigate={() => setActive(null)} />
                      ))}
                    </motion.div>
                  ))}
                </div>
              ) : (
              <div className={activeCat.variant === "apple" ? "col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10" : "col-span-8 grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-3"}>
                {activeCat.links.map((l, i) => (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.04 + i * 0.04, ease: EASE }}
                  >
                    <NavItem link={l} apple={activeCat.variant === "apple"} onNavigate={() => setActive(null)} />
                  </motion.div>
                ))}
              </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 移动端分类手风琴 */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto md:hidden"
            aria-label="移动端导航"
          >
            <div className="space-y-1 px-5 pb-5">
              {categories.map((c) => (
                <div key={c.label} className="border-b border-border/60 last:border-b-0">
                  <button
                    type="button"
                    aria-expanded={mobileCat === c.label}
                    onClick={() => setMobileCat(mobileCat === c.label ? null : c.label)}
                    className="flex w-full items-center justify-between px-3 py-3.5 font-display text-lg"
                  >
                    {c.label}
                    <ChevronDown
                      className={cn(
                        "size-4 text-muted-foreground transition-transform duration-300",
                        mobileCat === c.label && "rotate-180",
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileCat === c.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-3">
                          {c.groups
                            ? c.groups.map((g) => (
                                <div key={g.title} className="pt-2 first:pt-0">
                                  <p className={cn("pb-1 text-xs font-medium tracking-widest text-muted-foreground", c.variant === "apple" ? "px-2" : "px-4")}>{g.title}</p>
                                  {g.links.map((l) => (
                                    <NavItem key={l.label} link={l} apple={c.variant === "apple"} onNavigate={() => setOpen(false)} />
                                  ))}
                                </div>
                              ))
                            : c.links.map((l) => (
                                <NavItem key={l.label} link={l} apple={c.variant === "apple"} onNavigate={() => setOpen(false)} />
                              ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              {user ? (
                <>
                  <Link
                    href="/testing/my"
                    className="mt-3 flex items-center justify-center rounded-full border border-border bg-card px-4 py-3 text-sm"
                    onClick={() => setOpen(false)}
                  >
                    我的报名
                  </Link>
                  <a
                    href="https://account.koring.space"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center justify-center rounded-full border border-border bg-card px-4 py-3 text-sm"
                    onClick={() => setOpen(false)}
                  >
                    管理 Koring Account
                  </a>
                </>
              ) : (
                <Link
                  href="/account-signup"
                  className="mt-3 flex items-center justify-center rounded-full border border-border bg-card px-4 py-3 text-sm"
                  onClick={() => setOpen(false)}
                >
                  注册 Account
                </Link>
              )}
              <Link
                href="/launcher/download"
                className="mt-2 flex items-center justify-center rounded-full bg-foreground px-4 py-3 text-sm text-background"
                onClick={() => setOpen(false)}
              >
                试试 Launcher
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export { Header };

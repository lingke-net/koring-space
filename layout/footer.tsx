import Image from "next/image";
import Link from "next/link";
import { SITE_BUILD_LABEL, SITE_VERSION } from "@/lib/site-build";
import { StatusWidget } from "@/components/status-widget";

const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "产品",
    links: [
      { label: "Launcher", href: "/launcher" },
      { label: "Account", href: "/account-signup" },
      { label: "ServerFox", href: "/projects#serverfox" },
      { label: "SkinEditer", href: "/for-creators" },
      { label: "Pantoray UI", href: "/projects#koring-pantoray-ui" },
      { label: "Sanshe Play", href: "https://docs.play.lenjing.work", external: true },
      { label: "MChine Space", href: "https://mchine.space", external: true },
      { label: "Foreign Exchange Fund", href: "/projects#koring-foreign-exchange-fund" },
    ],
  },
  {
    title: "守则",
    links: [
      { label: "责任与原则", href: "/principles" },
      { label: "全部协议", href: "/agreements" },
      { label: "用户协议", href: "/terms" },
      { label: "BETA 测试协议", href: "/beta-agreement" },
      { label: "隐私条款", href: "/privacy" },
    ],
  },
  {
    title: "我们",
    links: [
      { label: "关于我们", href: "/about" },
      { label: "为玩家", href: "/for-players" },
      { label: "为创作者", href: "/for-creators" },
      { label: "项目", href: "/projects" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Testing", href: "/testing" },
      { label: "MCDA", href: "https://www.mcda.cn", external: true },
      { label: "GitHub", href: "https://github.com/lingke-net", external: true },
      { label: "联系", href: "mailto:hi@lenjing.email" },
    ],
  },
  {
    title: "支持与社区",
    links: [
      { label: "服务状态", href: "https://status.koring.space", external: true },
      { label: "Community", href: "https://community.koring.space/", external: true },
      { label: "Support", href: "/report" },
    ],
  },
  {
    title: "伙伴",
    links: [
      { label: "瓴克科技", href: "https://lingke.ink/", external: true },
      { label: "棱镜视界", href: "https://lenjing.cn/", external: true },
      { label: "RIVFOX.COM", href: "https://rivfox.com/", external: true },
      { label: "追梦者", href: "https://dream-pep.cn/", external: true },
    ],
  },
];

function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_repeat(5,1fr)] md:grid-cols-3">
          <div>
            <Link href="/" className="font-display text-2xl font-bold tracking-tight">
              Koring Team<span className="text-[#366EFA]">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Prism Horizon 旗下创意工作室，做 Minecraft 生态工具与创作者服务。
            </p>
            <a
              href="mailto:hi@lenjing.email"
              className="link-slide mt-5 inline-block text-sm text-muted-foreground hover:text-foreground"
            >
              hi@lenjing.email
            </a>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-medium">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-slide hover:text-foreground">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="link-slide hover:text-foreground">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-start justify-between gap-x-10 gap-y-6 border-t border-border/70 pt-8">
          <div className="min-w-64 flex-1 space-y-2 text-xs leading-relaxed text-muted-foreground/80">
            <p>
              © {new Date().getFullYear()} Koring Team. All rights reserved. · 棱镜视界，创造超越想象的视界 ·
              本站版本 v{SITE_VERSION} · 编译于 {SITE_BUILD_LABEL}（UTC+8）
            </p>
            <p>
              Koring Launcher 是一个非官方的 Minecraft 启动器，与 Mojang Studios、Microsoft
              或他们位于中国大陆的代理公司之间并无任何从属或关联。
            </p>
            <p>
              “Minecraft” 以及 “我的世界” 为美国微软公司的商标。Koring Launcher
              和本网站与美国微软公司之间没有从属关系。
            </p>
            <p>Koring Team 是 Lingke Network 旗下 Prism Horizon 独立运营的创意化工作室。</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="https://www.mcda.cn/organizations/koring"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MCDA 组织成员"
              className="inline-flex rounded-lg transition-opacity hover:opacity-80"
            >
              <Image
                src="/mcda/members.svg"
                alt="MCDA 组织成员"
                width={1711}
                height={388}
                className="h-auto w-32"
              />
            </a>
            <div className="-mt-4">
              <StatusWidget />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { Footer };

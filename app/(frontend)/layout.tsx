import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/layout/header";
import { Footer } from "@/layout/footer";
import { cn } from "@/lib/utils";
import { Providers } from "./providers";
import { PageTransition } from "@/components/page-transition";
import { HeaderBanner } from "@/components/header-banner";
import { bannerCookieName } from "@/lib/banner-utils";
import { getHeaderBanner } from "@/lib/site-settings";
import { cookies } from "next/headers";

// 字体只走 next/font 一条路：产物带哈希、CDN immutable 长缓存，
// 不要再在 CSS 里 @font-face 引 public 路径，否则同一字体下两遍。
const alimamaFangYuan = localFont({
  src: "./fonts/Alimama.woff2",
  variable: "--font-alimama",
  display: "swap",
  declarations: [{ prop: "font-variation-settings", value: "'BEVL' 0" }],
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Koring Team",
  description: "Koring Team 工作室",
  icons: {
    icon: "/run.svg",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#201e1c" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const banner = await getHeaderBanner();
  const cookieStore = await cookies();
  const bannerDismissed = banner
    ? cookieStore.has(bannerCookieName(banner.cookieId))
    : false;
  const bannerExpired = Boolean(
    banner?.countdownEnabled &&
      banner.countdownTo &&
      Date.now() >= new Date(banner.countdownTo).getTime(),
  );
  const showBanner = Boolean(
    banner?.enabled && banner.content && !bannerDismissed && !bannerExpired,
  );
  return (
    <html
        lang="zh-CN"
        data-vt-scope="route"
        suppressHydrationWarning
        className={cn("h-full", "antialiased", alimamaFangYuan.variable, geistMono.variable, "font-sans")}
        style={
          {
            "--koring-banner-h": showBanner ? "40px" : "0px",
          } as React.CSSProperties
        }
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
        {showBanner && banner && <HeaderBanner settings={banner} />}
        <Header />
        <div style={{ height: "calc(64px + var(--koring-banner-h, 0px))" }} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
          <PageTransition>{children}</PageTransition>
        </main>
        
        <Footer/>
        </Providers>
      </body>
    </html>
  );
}

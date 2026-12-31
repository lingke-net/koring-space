import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/layout/header";
import { Footer } from "@/layout/footer";
import { cn } from "@/lib/utils";
import { Providers } from "./providers";
import { PageTransition } from "@/components/page-transition";

const alimamaFangYuan = localFont({
  src: "../../public/font/Alimama.ttf",
  variable: "--font-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "../../public/font/GeistMono-Variable.woff2",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
        lang="zh-CN"
        data-vt-scope="route"
        suppressHydrationWarning
        className={cn("h-full", "antialiased", alimamaFangYuan.variable, geistMono.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
        <Header />
        <div style={{ height: 64 }} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
          <PageTransition>{children}</PageTransition>
        </main>
        
        <Footer/>
        </Providers>
      </body>
    </html>
  );
}

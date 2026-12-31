"use client";

import { ThemeProvider } from "next-themes";
import { Rum } from "@/components/rum";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} themes={["light", "dark"]} disableTransitionOnChange>
      <Rum />
      {children}
    </ThemeProvider>
  );
}

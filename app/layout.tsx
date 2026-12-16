import type { Metadata } from "next";
import { PageProgress } from "@/components/page-progress";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Radiant | AI Product Engineer & Software Engineer",
    template: "%s",
  },
  description: "AI product engineer and software engineer building reliable voice agents, financial platforms, and agentic products.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><PageProgress />{children}</body></html>;
}

import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peter Sidorov — Frontend / Fullstack Developer",
  description:
    "Peter Sidorov is a frontend and fullstack developer with 6+ years of experience building SaaS products, AI-powered tools, and reliable web applications.",
  openGraph: {
    title: "Peter Sidorov — Frontend / Fullstack Developer",
    description:
      "Six years building thoughtful interfaces and the systems behind them.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

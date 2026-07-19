import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PerformanceObserver } from "@/components/performance-observer";
import "./globals.css";
export const metadata: Metadata = { metadataBase: new URL("https://quentrader.com"), title: { default: "QuenTrader | Market Intelligence", template: "%s | QuenTrader" }, description: "A refined workspace for market intelligence, research, and portfolio clarity.", openGraph: { type: "website", siteName: "QuenTrader" }, twitter: { card: "summary_large_image" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className="bg-[#080d1a]"><body className="antialiased"><PerformanceObserver /><Header />{children}<Footer /></body></html>; }

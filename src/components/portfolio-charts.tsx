"use client";
import dynamic from "next/dynamic";
import type { Analytics } from "@/lib/portfolio-analytics";
const ChartBody = dynamic(() => import("./portfolio-charts-body").then(module => module.ChartBody), { ssr: false, loading: () => <div className="glass-card h-72 animate-pulse" /> });
export function PortfolioCharts({ analytics }: { analytics: Analytics }) { if (!analytics.holdings.length) return <div className="glass-card p-10 text-center text-sm text-slate-500">Add portfolio transactions to unlock performance and allocation analytics.</div>; return <ChartBody analytics={analytics} />; }

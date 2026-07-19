import { Suspense } from "react";
import { WatchlistClient } from "@/components/watchlist-client";
import { getMarketAssets } from "@/lib/market-data";
import { getWatchlist } from "@/lib/watchlist";
async function WatchlistContent() { const [{ assets, configured }, markets] = await Promise.all([getWatchlist(), getMarketAssets(50)]); return <WatchlistClient initialAssets={assets} marketAssets={markets} configured={configured} />; }
export default function WatchlistPage() { return <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8"><p className="section-kicker">Personal markets</p><h1 className="mt-2 text-3xl font-semibold text-white">Watchlist</h1><p className="mt-3 text-slate-400">A focused list of assets, always synchronized to your account.</p><Suspense fallback={<div className="glass-card mt-8 h-72 animate-pulse" />}><WatchlistContent /></Suspense></main> }

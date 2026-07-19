"use client";
export default function WatchlistError({ reset }: { error: Error; reset: () => void }) { return <main className="mx-auto px-5 py-24 text-center"><h1 className="text-2xl font-semibold text-white">Unable to load your watchlist.</h1><button className="button-primary mt-6" onClick={reset}>Try again</button></main> }

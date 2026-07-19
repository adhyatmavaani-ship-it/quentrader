"use client";
export default function NewsError({ reset }: { error: Error; reset: () => void }) { return <main className="px-5 py-24 text-center"><h1 className="text-2xl font-semibold text-white">News is temporarily unavailable.</h1><button className="button-primary mt-6" onClick={reset}>Try again</button></main> }

import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleCard } from "@/components/article-card";
import { getArticles } from "@/lib/news";
export const revalidate = 900; export const metadata: Metadata = { title: "Market News", description: "Crypto, AI, technology, and finance intelligence from QuenTrader.", alternates: { canonical: "/news" } };
async function NewsFeed() { const articles = await getArticles(); return <div className="mt-8 grid gap-4 md:grid-cols-2">{articles.map(article => <ArticleCard article={article} key={article.slug} />)}</div> }
export default function NewsPage() { return <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8"><p className="section-kicker">Intelligence</p><h1 className="mt-2 text-3xl font-semibold text-white">Market news</h1><p className="mt-3 text-slate-400">Crypto, artificial intelligence, technology, and finance—curated for context.</p><Suspense fallback={<div className="mt-8 grid gap-4 md:grid-cols-2">{Array.from({ length: 4 }, (_, index) => <div className="glass-card h-48 animate-pulse" key={index} />)}</div>}><NewsFeed /></Suspense></main> }

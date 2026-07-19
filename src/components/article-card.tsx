import Link from "next/link";
import type { Article } from "@/lib/news";
import { readingTime } from "@/lib/news";
export function ArticleCard({ article }: { article: Article }) { return <article className="glass-card p-5"><div className="flex justify-between text-xs"><span className="text-cyan-300">{article.category}</span><span className="text-slate-500">{readingTime(article)} min read</span></div><h2 className="mt-4 text-lg font-medium leading-6 text-white"><Link href={`/news/${article.slug}`}>{article.title}</Link></h2><p className="mt-3 text-sm leading-6 text-slate-400">{article.excerpt}</p><p className="mt-5 text-xs text-slate-500">{article.author} · {new Date(article.publishedAt).toLocaleDateString()}</p></article> }

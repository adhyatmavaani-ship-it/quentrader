import { ArrowUpRight, Bot, BrainCircuit, CalendarDays, ChevronRight, Globe2, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";
import { MarketTable } from "@/components/market-table";
import { MarketPulse } from "@/components/market-pulse";
import { getFearAndGreed, getMarketAssets, newsItems } from "@/lib/market-data";

const features = [
  ["Market intelligence", "High-signal market data, sentiment, and catalysts in a single calm workspace.", Globe2],
  ["AI research copilot", "Turn complex price action into clear, structured research—not financial advice.", BrainCircuit],
  ["Portfolio clarity", "Bring holdings, watchlists, and risk context together before the next decision.", TrendingUp],
];

export default async function Home() {
  const [marketAssets, sentiment] = await Promise.all([getMarketAssets(5), getFearAndGreed()]);
  return (
    <main className="overflow-hidden">
      <section className="relative isolate px-5 pb-20 pt-16 sm:px-8 lg:pb-28 lg:pt-24">
        <div className="hero-glow absolute inset-x-0 top-0 -z-10 mx-auto h-[540px] max-w-5xl" />
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow mx-auto"><Sparkles size={14} /> Intelligence for the next market move</div>
            <h1 className="mt-7 text-balance text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">Trade with a clearer <span className="text-gradient">point of view.</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-400">QuenTrader combines real-time markets, context-rich news, and AI-assisted research into one refined operating system for modern investors.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/dashboard" className="button-primary">Explore the terminal <ArrowUpRight size={17} /></Link>
              <Link href="/markets" className="button-secondary">View markets <ChevronRight size={17} /></Link>
            </div>
            <p className="mt-5 text-xs text-slate-500">Built for research. Not financial advice.</p>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-[1.55fr_.85fr]">
            <MarketPulse />
            <div className="glass-card p-5 sm:p-6">
              <div className="flex items-center justify-between"><div><p className="section-kicker">Market mood</p><h2 className="mt-1 text-lg font-medium text-white">Fear &amp; Greed Index</h2></div><div className="grid size-12 place-items-center rounded-full border border-amber-300/20 bg-amber-400/10 text-amber-300"><TrendingUp size={20} /></div></div>
              <div className="mt-8 flex items-end gap-4"><span className="text-6xl font-semibold tracking-tight text-white">{sentiment.value}</span><span className="mb-2 rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300">{sentiment.classification}</span></div>
              <div className="mt-7 h-2 rounded-full bg-gradient-to-r from-red-400 via-amber-300 to-emerald-400"><div className="relative -top-1 size-4 rounded-full border-2 border-[#0b1020] bg-white shadow-lg" style={{ marginLeft: `${sentiment.value}%` }} /></div>
              <p className="mt-6 text-sm leading-6 text-slate-400">Risk appetite is elevated. Follow the data, define invalidation, and keep position sizing intentional.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.015] px-5 py-16 sm:px-8"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="section-kicker">Live overview</p><h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Markets at a glance</h2></div><Link className="text-sm font-medium text-cyan-300 hover:text-cyan-200" href="/markets">Full market explorer →</Link></div><div className="mt-8"><MarketTable assets={marketAssets} /></div></div></section>

      <section className="px-5 py-20 sm:px-8"><div className="mx-auto max-w-7xl"><div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr]"><div><p className="section-kicker">AI research, your way</p><h2 className="mt-3 text-4xl font-semibold tracking-[-.04em] text-white">Ask better questions.<br /><span className="text-slate-500">See stronger context.</span></h2><p className="mt-5 max-w-md leading-7 text-slate-400">Use a focused conversational workspace for market explanations, technical concepts, and research briefs.</p><Link href="/ai-signals" className="button-primary mt-8">Open AI workspace <Bot size={17} /></Link></div><div className="glass-card relative overflow-hidden p-5 sm:p-7"><div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgba(34,211,238,.12),transparent_34%)]" /><div className="relative"><div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-xl bg-cyan-400 text-slate-950"><Bot size={18} /></div><div><p className="text-sm font-medium text-white">Quen AI</p><p className="text-xs text-emerald-300">● Online research mode</p></div></div><div className="mt-7 max-w-[90%] rounded-2xl rounded-tl-sm border border-white/[.08] bg-white/[.05] p-4 text-sm leading-6 text-slate-300">What are the major BTC levels and catalysts to watch this week?</div><div className="ml-auto mt-4 max-w-[93%] rounded-2xl rounded-tr-sm bg-cyan-300 p-4 text-sm leading-6 text-slate-950">I can map key levels from your preferred timeframe, summarize current catalysts, and turn that into a research checklist. Where should we start?</div><div className="mt-7 flex items-center gap-3 rounded-xl border border-white/[.08] bg-slate-950/50 p-3 text-sm text-slate-500"><Sparkles size={16} className="text-cyan-300" /> Ask about trends, setups, or market concepts <ArrowUpRight size={15} className="ml-auto" /></div></div></div></div></div></section>

      <section className="px-5 pb-20 sm:px-8"><div className="mx-auto max-w-7xl"><div className="grid gap-4 md:grid-cols-3">{features.map(([title, text, Icon]) => <article className="glass-card group p-6" key={title as string}><div className="grid size-11 place-items-center rounded-xl border border-cyan-300/10 bg-cyan-400/10 text-cyan-300 transition group-hover:scale-110"><Icon size={21} /></div><h3 className="mt-6 text-lg font-medium text-white">{title as string}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text as string}</p></article>)}</div></div></section>

      <section className="border-t border-white/[.07] px-5 py-20 sm:px-8"><div className="mx-auto max-w-7xl"><div className="flex items-end justify-between gap-6"><div><p className="section-kicker">Signal over noise</p><h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Latest intelligence</h2></div><Link href="/news" className="hidden text-sm text-cyan-300 sm:block">All news →</Link></div><div className="mt-8 grid gap-4 md:grid-cols-3">{newsItems.map((item) => <article className="glass-card p-5" key={item.title}><div className="flex justify-between text-xs"><span className="rounded-full bg-white/[.06] px-2.5 py-1 text-cyan-200">{item.category}</span><span className="text-slate-500">{item.readTime}</span></div><h3 className="mt-5 text-lg font-medium leading-6 text-white">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p><Link href="/news" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-white">Read brief <ArrowUpRight size={15} /></Link></article>)}</div></div></section>
      <section className="px-5 pb-24 sm:px-8"><div className="mx-auto max-w-7xl rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/15 via-blue-500/10 to-violet-500/10 px-6 py-14 text-center sm:px-12"><CalendarDays className="mx-auto text-cyan-300" size={26} /><h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">Build your market rhythm.</h2><p className="mx-auto mt-3 max-w-xl text-slate-400">A disciplined research workspace, designed to get out of your way.</p><Link href="/register" className="button-primary mt-7">Create free account <ArrowUpRight size={17} /></Link></div></section>
    </main>
  );
}

# QuenTrader

Production-oriented market intelligence platform built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Supabase-ready server boundaries.

## Local development

1. Copy `.env.example` to `.env.local` and configure the required services.
2. Install dependencies with `npm install`.
3. Run `npm run dev`.

## Architecture

- `src/app`: App Router pages, API routes, metadata routes, and route-level SEO.
- `src/components`: reusable navigation, market, and layout components.
- `src/lib`: framework-agnostic market contracts and Supabase server client.

Market UI renders resilient sample data until a provider adapter is configured. The `/api/markets` endpoint has CDN-friendly cache headers and is the intended boundary for a CoinGecko provider adapter. Supabase is optional at boot, so deployment remains healthy until credentials are supplied.

## Deployment

Deploy to Vercel with all values from `.env.example` configured in Project Settings. Place Cloudflare in front of the Vercel deployment for DNS, edge caching, and WAF controls. Set `NEXT_PUBLIC_SITE_URL` to the production canonical URL.

## Security

Response security headers are set in `next.config.ts`. Never expose service-role or third-party provider keys to the browser. Add Supabase Row Level Security policies before enabling portfolios, watchlists, or editorial publishing.

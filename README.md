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

## Production deployment

Deploy to Vercel with all values from `.env.example` configured in Project Settings, or run the production container with `docker compose up --build app`. Place Cloudflare in front of the deployment for DNS, edge caching, WAF controls, and rate limiting. Set `NEXT_PUBLIC_SITE_URL` to the production canonical URL; it is the only currently required production variable.

Operational checks are available at `/liveness` (process health) and `/readiness` (configuration readiness). Each request receives an `X-Request-Id` response header for log correlation. Logs are structured JSON and redact credential-shaped keys. Sentry and analytics are intentionally provider-neutral placeholders until a vendor is selected.

See [Deployment](docs/DEPLOYMENT.md), [Docker](docs/DOCKER.md), and [GitHub Actions](docs/GITHUB_ACTIONS.md) for operations guidance.

## Architecture

```text
Browser -> CDN/WAF/rate limiting -> Next.js container
                                  -> middleware: request ID + auth gate
                                  -> App Router / API routes
                                  -> optional Supabase and market providers
```

## Security

Response security headers include CSP, clickjacking protection, MIME sniffing protection, referrer policy, and permissions policy. Cookie sessions are only inspected server-side; ensure the production reverse proxy uses HTTPS. Never expose service-role or third-party provider keys to the browser. Add Supabase Row Level Security policies before enabling portfolios, watchlists, or editorial publishing.

## Performance notes

The image pipeline serves AVIF/WebP where supported, route data uses Next revalidation, and the production Docker image uses standalone output. Keep large client-only charts behind their existing client boundaries; add `next/dynamic` only when profiling identifies a route-specific bundle issue. Run Lighthouse against the deployed site after each significant UI change.

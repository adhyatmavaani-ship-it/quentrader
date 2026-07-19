# Production Deployment Audit

**Repository:** queintrader.com
**Audit Date:** 2026-07-19T16:19:44+05:30
**Node Version:** 20
**Next.js Version:** 15.5.20
**Framework:** React 19, TypeScript 5, Tailwind CSS v4

## Verification Results

| Check | Command | Status |
|-------|---------|--------|
| TypeScript | `npm run typecheck` | Passed |
| ESLint | `npm run lint` | Passed |
| Production Build | `npm run build` | Passed |

---

## Critical Issues (Blockers preventing deployment)

1. **Missing required production environment variable**
   - `NEXT_PUBLIC_SITE_URL` is defined in `.env.example` but **not** present in `.env.local`.
   - `assertProductionEnvironment()` in `src/lib/environment.ts:17-21` throws at startup if this variable is missing or malformed in production.
   - **Fix:** Add `NEXT_PUBLIC_SITE_URL=https://quentrader.com` to `.env.local` for local builds and ensure it is set in Vercel/Render/etc. project settings.

2. **404 pages referenced in sitemap and navigation that do not exist**
   - The sitemap (`src/app/sitemap.ts`) lists `/academy`, `/pricing`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms`.
   - The header (`src/components/header.tsx`) links to `/academy` and `/pricing`.
   - The footer (`src/components/footer.tsx`) links to `/privacy`, `/terms`, `/contact`, `/faq`.
   - **None of these routes exist in `src/app/`.** Search engines and users hitting these links will receive 404 responses.
   - **Fix:** Create placeholder pages for each missing route or remove the links/sitemap entries until they are implemented.

3. **Auth callback does not complete Supabase session exchange**
   - `src/app/auth/callback/route.ts` only redirects based on the `next` query parameter. It never calls `supabase.auth.exchangeCodeForSession()` or `supabase.auth.getSession()`.
   - After an OAuth redirect or email confirmation, the user session is **never established** in the browser.
   - **Fix:** Update the callback to exchange the auth code for a session and set the session cookies before redirecting.

4. **Missing `next/font` import for `--font-inter`**
   - `src/app/globals.css:6` uses `var(--font-inter)`, but no `next/font` import exists anywhere in the app. The CSS variable is never defined.
   - **Fix:** Import `Inter` via `next/font/google` in `src/app/layout.tsx` and expose it as `--font-inter`.

---

## Warnings (Non-critical issues that should be addressed)

5. **Content Security Policy allows unsafe inline/eval and broad network sources**
   - `next.config.ts:4` sets `script-src 'self' 'unsafe-inline' 'unsafe-eval'`. This is required for Next.js to function but reduces XSS protection.
   - `img-src 'self' data: https:` and `connect-src 'self' https: wss:` allow any HTTPS origin, which defeats the purpose of CSP for those directives.
   - **Recommendation:** Restrict `img-src` to known image hosts (`coin-images.coingecko.com`, `assets.coingecko.com`, `data:`) and restrict `connect-src` to known API endpoints. Accept `unsafe-inline`/`unsafe-eval` as a known Next.js limitation.

6. **Missing security headers**
   - `X-XSS-Protection: 1; mode=block` is absent.
   - `Strict-Transport-Security` (HSTS) is absent. If TLS termination happens at a reverse proxy or CDN (Vercel/Cloudflare), this header should be added there rather than in Next.js.
   - **Recommendation:** Add HSTS and X-XSS-Protection headers at the edge/CDN layer.

7. **No automated test suite**
   - `package.json` has no `test` script. The CI workflow (`ci.yml:23`) runs `npm run test --if-present`, which is a no-op.
   - **Recommendation:** Add unit/integration tests (Vitest or Jest) for critical paths: auth, middleware, environment validation, and API routes.

8. **Supabase `SUPABASE_SERVICE_ROLE_KEY` not present in `.env.local`**
   - `.env.example` includes `SUPABASE_SERVICE_ROLE_KEY`, but `.env.local` does not.
   - Server-side code (`src/lib/supabase/server.ts`, `src/lib/supabase/middleware.ts`) does not currently use the service role key, but any future admin/background operations that require bypassing RLS will fail without it.
   - **Recommendation:** Add it to `.env.local` for full-stack development parity and ensure it is injected in production secrets.

9. **Slow filesystem warning on build**
   - `npm run build` emits: `Slow filesystem detected. The benchmark took 313ms`.
   - This does not block the build but may affect Docker build performance on Windows or network-mounted volumes.
   - **Recommendation:** Run builds on a local SSD or adjust Docker Desktop resource settings.

10. **Middleware bundle size**
    - `Middleware` is reported as **98.9 kB** in the build output. This is the entire middleware edge runtime bundle.
    - **Recommendation:** Review imports in `middleware.ts` and `src/lib/supabase/middleware.ts` for unnecessary dependencies. Keep middleware logic minimal.

11. **OpenGraph metadata is incomplete**
    - `src/app/layout.tsx:6` sets `openGraph: { type: "website", siteName: "QuenTrader" }` but omits `title`, `description`, and `url`.
    - Social media link previews will be less informative.
    - **Recommendation:** Add `title`, `description`, `url`, and `images` to the OpenGraph configuration.

12. **Structured Data (JSON-LD) is absent**
    - No `application/ld+json` blocks are rendered. Search engines benefit from Organization/WebSite structured data.
    - **Recommendation:** Add JSON-LD for `Organization` and `WebSite` in the root layout or homepage.

13. **`vercel.svg` and `next.svg` are in `public/` but unused**
    - These are default Next.js template assets that are not referenced anywhere in the app.
    - **Recommendation:** Remove unused public assets to reduce bundle size and confusion.

---

## Recommendations (Optimization and best practice suggestions)

14. **Enable Sentry / error tracking**
    - `SENTRY_DSN` is present in `.env.example` but empty. `instrumentation.ts` is ready to capture request errors.
    - **Recommendation:** Configure a Sentry DSN in production for error observability.

15. **Add canonical URL handling**
    - While `metadataBase` is set, individual pages do not override `alternates.canonical`.
    - **Recommendation:** Set canonical URLs on key pages (homepage, markets, news) to prevent duplicate content issues.

16. **Add `X-Request-Id` to all responses consistently**
    - Middleware sets `x-request-id`, but static responses (`/robots.txt`, `/sitemap.xml`) may not include it.
    - **Recommendation:** Ensure all route handlers and metadata routes propagate the request ID for log correlation.

17. **Docker image hardening**
    - Consider adding `USER nextjs` (already done) and `HEALTHCHECK` (already done).
    - **Recommendation:** Add a non-root `USER` at build stages as well, or ensure no build steps run as root. Consider using `npm ci --omit=dev` if devDependencies are not needed at runtime.

18. **Rate limiting for public API routes**
    - `/api/markets` is public and proxies to CoinGecko. No rate limiting is in place.
    - **Recommendation:** Add rate limiting (Vercel Edge Middleware or upstream WAF) to prevent abuse and protect upstream API quotas.

19. **Add `npm audit` to CI**
    - `npm audit` is not run in `ci.yml`.
    - **Recommendation:** Add `npm audit --audit-level=high` to the CI workflow to catch dependency vulnerabilities early.

20. **Cloudflare / CDN configuration**
    - The README mentions placing Cloudflare in front for DNS, edge caching, WAF, and rate limiting.
    - **Recommendation:** Configure Cloudflare Page Rules for cache TTL on static assets, enable Argo/Smart Routing if available, and set up WAF rules for common attack patterns.

---

## Launch Checklist

### Pre-Deployment
- [ ] Set `NEXT_PUBLIC_SITE_URL` in production environment (Vercel / Docker secret)
- [ ] Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in production secrets
- [ ] Add optional API keys (`COINGECKO_API_KEY`, `NEWS_API_KEY`, `FINNHUB_API_KEY`) if not using fallbacks
- [ ] Fix `/auth/callback` to exchange auth code for session
- [ ] Create placeholder pages for `/academy`, `/pricing`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms` or remove links/sitemap entries
- [ ] Add `next/font` import for `Inter` font
- [ ] Review and tighten CSP if feasible

### CI/CD
- [ ] Verify GitHub Actions `CI / verify` check passes on the target branch
- [ ] Enable branch protection requiring CI pass before merge
- [ ] Consider adding `npm audit` to CI

### Infrastructure
- [ ] Configure Vercel project with correct environment variables
- [ ] Set up Supabase project and enable Row Level Security policies before enabling user data
- [ ] Configure Cloudflare (DNS, WAF, rate limiting, edge caching)
- [ ] Verify `/liveness` and `/readiness` endpoints in production
- [ ] Confirm HSTS is enforced at CDN/reverse proxy level

### SEO & Content
- [ ] Add OpenGraph `title`, `description`, `url`, `images`
- [ ] Add JSON-LD structured data for Organization
- [ ] Set canonical URLs on key pages
- [ ] Verify robots.txt and sitemap.xml are accessible at production URL
- [ ] Verify RSS feed is accessible at `/rss.xml`

### Performance
- [ ] Run Lighthouse against deployed production URL
- [ ] Verify image optimization (AVIF/WebP) is serving correctly
- [ ] Monitor First Load JS (currently ~129 kB shared)
- [ ] Review middleware bundle size (currently ~98.9 kB)

### Observability
- [ ] Configure Sentry DSN for production error tracking
- [ ] Verify structured logs are captured by the platform
- [ ] Ensure `X-Request-Id` is present on all response types

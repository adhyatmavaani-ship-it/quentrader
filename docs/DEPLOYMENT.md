# Deployment guide

## Required configuration

Set `NODE_ENV=production` and `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS URL. Startup stops with a readable configuration error when this URL is missing or malformed. Do not place credentials in variables prefixed with `NEXT_PUBLIC_`.

Supabase, market providers, Sentry, and analytics are optional integrations. Their absence does not make the service unavailable because the application has fallback behavior.

## Runtime checks

- `GET /liveness` confirms the Node/Next process can answer HTTP.
- `GET /readiness` confirms required production configuration is valid. It returns `503` before the app is ready.

Configure the load balancer to use `/readiness` for traffic admission and `/liveness` for process restarts. Neither endpoint returns secrets.

## Reverse proxy

Terminate TLS at the load balancer or reverse proxy, redirect HTTP to HTTPS, and forward `X-Forwarded-For` / `X-Forwarded-Proto`. Keep the container private to the proxy where possible.

## Security operations

Use a managed WAF/rate limiter at the edge for public routes. Review Supabase Row Level Security before enabling user data. Rotate provider keys through the deployment secret store; never commit `.env.local`.

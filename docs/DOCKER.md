# Docker guide

Build and run the production container:

```bash
docker compose up --build app
```

The production image is multi-stage, runs as an unprivileged user, uses Next standalone output, and health-checks `/liveness`. Its filesystem remains writable for Next's incremental data cache; preserve that runtime cache with a platform volume if required.

For local hot reload:

```bash
docker compose --profile dev up --build dev
```

Provide deployment values through `.env.local` locally or your platform's secret manager in production.

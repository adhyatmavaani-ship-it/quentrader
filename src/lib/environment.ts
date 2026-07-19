type EnvironmentIssue = { key: string; reason: string };

const requiredInProduction = ["NEXT_PUBLIC_SITE_URL"] as const;

export function validateEnvironment(): EnvironmentIssue[] {
  const issues: EnvironmentIssue[] = [];
  for (const key of requiredInProduction) {
    const value = process.env[key];
    if (!value) issues.push({ key, reason: "is required in production" });
    else {
      try { new URL(value); } catch { issues.push({ key, reason: "must be an absolute URL" }); }
    }
  }
  return issues;
}

export function assertProductionEnvironment() {
  if (process.env.NODE_ENV !== "production") return;
  const issues = validateEnvironment();
  if (issues.length) throw new Error(`Invalid production environment: ${issues.map(({ key, reason }) => `${key} ${reason}`).join(", ")}. Check deployment environment variables.`);
}

export function configuredIntegrations() {
  return {
    supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
    sentry: Boolean(process.env.SENTRY_DSN),
    analytics: Boolean(process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER && process.env.NEXT_PUBLIC_ANALYTICS_KEY),
  };
}

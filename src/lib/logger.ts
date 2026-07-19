type LogLevel = "info" | "warn" | "error";
type LogContext = Record<string, unknown>;

const redact = (value: unknown): unknown => {
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([key, item]) => [/(authorization|cookie|token|secret|key|password)/i.test(key) ? key : key, /(authorization|cookie|token|secret|key|password)/i.test(key) ? "[REDACTED]" : redact(item)]));
};

export function log(level: LogLevel, event: string, context: LogContext = {}) {
  const safeContext = redact(context) as LogContext;
  const payload = JSON.stringify({ timestamp: new Date().toISOString(), level, event, ...safeContext });
  if (level === "error") console.error(payload); else if (level === "warn") console.warn(payload); else console.info(payload);
}

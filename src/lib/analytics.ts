export type AnalyticsEvent = { name: string; properties?: Record<string, string | number | boolean> };

export function track(event: AnalyticsEvent) {
  if (typeof window === "undefined" || !process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || !process.env.NEXT_PUBLIC_ANALYTICS_KEY) return;
  window.dispatchEvent(new CustomEvent("quentrader:analytics", { detail: event }));
}

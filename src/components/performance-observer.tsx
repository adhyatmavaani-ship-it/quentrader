"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function PerformanceObserver() {
  useEffect(() => {
    if (!("PerformanceObserver" in window)) return;
    const observer = new window.PerformanceObserver((list) => list.getEntries().forEach((entry) => track({ name: "web_vital", properties: { metric: entry.name, value: Math.round(entry.startTime) } })));
    observer.observe({ type: "largest-contentful-paint", buffered: true });
    return () => observer.disconnect();
  }, []);
  return null;
}

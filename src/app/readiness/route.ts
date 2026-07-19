import { NextResponse } from "next/server";
import { configuredIntegrations, validateEnvironment } from "@/lib/environment";

export const dynamic = "force-dynamic";
export function GET() {
  const issues = process.env.NODE_ENV === "production" ? validateEnvironment() : [];
  if (issues.length) return NextResponse.json({ status: "not_ready", issues: issues.map(({ key }) => key) }, { status: 503, headers: { "Cache-Control": "no-store" } });
  return NextResponse.json({ status: "ready", integrations: configuredIntegrations() }, { headers: { "Cache-Control": "no-store" } });
}

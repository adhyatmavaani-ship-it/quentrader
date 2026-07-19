import { NextResponse } from "next/server";
import { getMarketAssets } from "@/lib/market-data";
export const revalidate = 60;
export async function GET(request: Request) { const limit = Number(new URL(request.url).searchParams.get("limit") ?? 20); const data = await getMarketAssets(Number.isFinite(limit) ? limit : 20); return NextResponse.json({ data, updatedAt: new Date().toISOString() }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }); }

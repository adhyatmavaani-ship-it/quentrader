import { NextResponse, type NextRequest } from "next/server";
const protectedPaths = ["/dashboard", "/portfolio", "/watchlist", "/profile", "/settings", "/admin"];
export function middleware(request: NextRequest) { if (!protectedPaths.some(path => request.nextUrl.pathname.startsWith(path))) return NextResponse.next(); if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return NextResponse.next(); const hasSession = request.cookies.getAll().some(cookie => cookie.name.startsWith("sb-") && cookie.name.endsWith("-auth-token")); if (!hasSession) return NextResponse.redirect(new URL("/login", request.url)); return NextResponse.next(); }
export const config = { matcher: ["/dashboard/:path*", "/portfolio/:path*", "/watchlist/:path*", "/profile/:path*", "/settings/:path*", "/admin/:path*"] };

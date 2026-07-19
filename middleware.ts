import { NextResponse, type NextRequest } from "next/server";
import { refreshSupabaseSession } from "@/lib/supabase/middleware";

const protectedPaths = ["/dashboard", "/portfolio", "/watchlist", "/profile", "/settings", "/admin"];
export async function middleware(request: NextRequest) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  const { response, claims } = await refreshSupabaseSession(request, requestId);
  if (protectedPaths.some(path => request.nextUrl.pathname.startsWith(path)) && process.env.NEXT_PUBLIC_SUPABASE_URL && !claims) {
    const redirect = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    redirect.headers.set("x-request-id", requestId);
    return redirect;
  }
  response.headers.set("x-request-id", requestId);
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };

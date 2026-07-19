import { NextResponse, type NextRequest } from "next/server";
const protectedPaths = ["/dashboard", "/portfolio", "/watchlist", "/profile", "/settings", "/admin"];
export function middleware(request: NextRequest) {
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();
  const headers = new Headers(request.headers);
  headers.set("x-request-id", requestId);
  const requestHeaders = { request: { headers } };
  let response: NextResponse;
  if (protectedPaths.some(path => request.nextUrl.pathname.startsWith(path)) && process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const hasSession = request.cookies.getAll().some(cookie => cookie.name.startsWith("sb-") && cookie.name.endsWith("-auth-token"));
    response = hasSession ? NextResponse.next(requestHeaders) : NextResponse.redirect(new URL("/login", request.url));
  } else response = NextResponse.next(requestHeaders);
  response.headers.set("x-request-id", requestId);
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };

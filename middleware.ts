import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifyAdminCookie } from "./lib/admin-auth";
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin/sign-in")) return NextResponse.next();
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (token && verifyAdminCookie(token)) return NextResponse.next();
  const signIn = new URL("/admin/sign-in", request.url);
  return NextResponse.redirect(signIn);
}
export const config = { matcher: ["/admin/:path*"] };

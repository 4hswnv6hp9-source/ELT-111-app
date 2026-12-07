import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { ADMIN_COOKIE, adminCookieOptions, makeAdminCookie } from "@/lib/admin-auth";
export const runtime = "nodejs";
function sameSecret(input: string, expected: string) { const a = Buffer.from(input); const b = Buffer.from(expected); return a.length === b.length && timingSafeEqual(a, b); }
export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 16) return NextResponse.json({ error: "Admin access is not configured. Set ADMIN_PASSWORD to a strong secret of at least 16 characters." }, { status: 503 });
  let body: { password?: unknown };
  try { body = await request.json() as { password?: unknown }; } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (typeof body.password !== "string" || !sameSecret(body.password, expected)) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, makeAdminCookie(expected), adminCookieOptions);
  return response;
}

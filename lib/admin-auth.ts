import { createHmac, timingSafeEqual } from "node:crypto";
export const ADMIN_COOKIE = "lingua_admin";
const MAX_AGE_SECONDS = 60 * 60 * 12;
function signature(expires: string, password: string) { return createHmac("sha256", password).update(`lingua-admin-v1:${expires}`).digest("hex"); }
export function makeAdminCookie(password: string, now = Date.now()) { const expires = String(Math.floor(now / 1000) + MAX_AGE_SECONDS); return `${expires}.${signature(expires, password)}`; }
export function verifyAdminCookie(value: string, now = Date.now()) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || value.length > 200) return false;
  const [expires, provided] = value.split(".");
  if (!expires || !provided || !/^\d+$/.test(expires) || !/^[a-f0-9]{64}$/.test(provided)) return false;
  const expiry = Number(expires);
  if (!Number.isSafeInteger(expiry) || expiry <= Math.floor(now / 1000) || expiry > Math.floor(now / 1000) + MAX_AGE_SECONDS) return false;
  const expected = signature(expires, password);
  return timingSafeEqual(Buffer.from(provided, "hex"), Buffer.from(expected, "hex"));
}
export const adminCookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/", maxAge: MAX_AGE_SECONDS };

import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export function authorizeApiRequest(request: Request) {
  const expected = process.env.CLASSROOM_API_TOKEN;
  const authorization = request.headers.get("authorization") ?? "";
  const supplied = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

  if (!expected || expected.length < 32) {
    return NextResponse.json({ error: "API access is not configured." }, { status: 503 });
  }

  const expectedBytes = Buffer.from(expected);
  const suppliedBytes = Buffer.from(supplied);
  const valid = expectedBytes.length === suppliedBytes.length && timingSafeEqual(expectedBytes, suppliedBytes);
  if (!valid) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  return null;
}

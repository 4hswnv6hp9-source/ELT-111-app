import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ status: "ok", app: "Lingua ELT-111", mode: "public-demo" });
}

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

const REQUEST_TYPES = new Set([
  "access",
  "rectification",
  "erasure",
  "restriction",
  "portability",
  "objection",
  "ccpa-delete",
  "other",
]);

const recentRequests = new Map<string, { count: number; start: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const current = recentRequests.get(ip) || { count: 0, start: now };
  if (now - current.start > 60_000) {
    current.count = 0;
    current.start = now;
  }
  current.count += 1;
  recentRequests.set(ip, current);
  if (recentRequests.size > 10_000) {
    for (const [key, value] of recentRequests) {
      if (now - value.start > 60_000) recentRequests.delete(key);
    }
  }
  return current.count > 5;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const requestType = typeof body?.requestType === "string" ? body.requestType : "";
  const details = typeof body?.details === "string" ? body.details : undefined;
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !REQUEST_TYPES.has(requestType) ||
    (details !== undefined && details.length > 5000)
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const created = db.privacyRequests.create({ email, requestType, details });
  return NextResponse.json({ ok: true, reference: created.id });
}

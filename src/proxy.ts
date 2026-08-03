import { NextRequest, NextResponse } from "next/server";

// CSRF hardening: mutating API requests from browsers must carry a matching
// Origin (or Referer). Requests without either header (CLI, scripts) pass.
export function proxy(req: NextRequest) {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") {
    return NextResponse.next();
  }
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  let source: string | null = origin;
  if (!source && referer) {
    try {
      source = new URL(referer).origin;
    } catch {
      source = null;
    }
  }
  const host = req.headers.get("host");
  if (source && host) {
    const allowed = source === `http://${host}` || source === `https://${host}`;
    if (!allowed) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};

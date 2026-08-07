import { getSession } from "@/lib/auth";
import { analyticsSummary, trackEvent } from "@/lib/analytics";
import { isModerator } from "@/lib/moderator";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession().catch(() => null);
  const body = await req.json().catch(() => null);
  const event = typeof body?.event === "string" ? body.event.trim().slice(0, 80) : "";
  if (!event) return NextResponse.json({ error: "Invalid event" }, { status: 400 });
  const path = typeof body?.path === "string" ? body.path.slice(0, 200) : undefined;
  const meta = body?.meta && typeof body.meta === "object" && !Array.isArray(body.meta)
    ? (body.meta as Record<string, unknown>)
    : undefined;
  trackEvent(event, { userId: session?.id ?? null, path, meta });
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const session = await getSession();
  if (!isModerator(session)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return NextResponse.json(analyticsSummary());
}

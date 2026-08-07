import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

function weekStartKey(date = new Date()): string {
  const d = new Date(date);
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return d.toISOString().slice(0, 10);
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({
    reviews: db.growthReviews.list(session.id),
    weekStart: weekStartKey(),
  });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const wentWell = typeof body?.wentWell === "string" ? body.wentWell.trim().slice(0, 2000) : "";
  const blockers = typeof body?.blockers === "string" ? body.blockers.trim().slice(0, 2000) : "";
  const nextFocus = typeof body?.nextFocus === "string" ? body.nextFocus.trim().slice(0, 1000) : "";
  if (!wentWell && !nextFocus) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const weekStart = weekStartKey();
  const review = db.growthReviews.save(session.id, weekStart, wentWell, blockers, nextFocus);
  return NextResponse.json({ review, reviews: db.growthReviews.list(session.id) });
}

import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.values.findAll(session.id);
  const hasMore = all.length > 100;
  const list = all.slice(0, 100);
  const assessments = list.map((a) => ({
    id: a.id,
    selfDirection: a.selfDirection,
    stimulation: a.stimulation,
    hedonism: a.hedonism,
    achievement: a.achievement,
    power: a.power,
    security: a.security,
    conformity: a.conformity,
    tradition: a.tradition,
    benevolence: a.benevolence,
    universalism: a.universalism,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore });
}

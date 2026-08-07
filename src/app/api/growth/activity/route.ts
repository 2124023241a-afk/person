import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeStreak } from "@/lib/growth";
import { NextResponse } from "next/server";

export async function POST() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  db.growthActivities.touch(session.id);
  const days = db.growthActivities.days(session.id);
  return NextResponse.json({ streak: computeStreak(days) });
}

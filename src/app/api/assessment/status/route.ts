import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({
    bigFive: !!db.bigFive.findLatest(session.id),
    multipleIntelligence: !!db.mi.findLatest(session.id),
    cognitive: !!db.cognitive.findLatest(session.id),
    values: !!db.values.findLatest(session.id),
    eq: !!db.eq.findLatest(session.id),
    capability: !!db.capability.findLatest(session.id),
    mbti: !!db.mbti.findLatest(session.id),
  });
}

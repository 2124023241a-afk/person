import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.eq.findAll(session.id);
  const assessments = all.map((a) => ({
    id: a.id,
    selfAwareness: a.selfAwareness,
    emotionRegulation: a.emotionRegulation,
    empathy: a.empathy,
    communication: a.communication,
    conflictResolution: a.conflictResolution,
    collaboration: a.collaboration,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: assessments.length });
}

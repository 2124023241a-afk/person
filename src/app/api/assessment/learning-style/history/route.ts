import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.learningStyle.findAll(session.id);
  return NextResponse.json({
    assessments: all.map((a) => ({ id: a.id, visualScore: a.visualScore, auditoryScore: a.auditoryScore, kinestheticScore: a.kinestheticScore, type: a.type, createdAt: a.createdAt })),
    count: all.length,
  });
}

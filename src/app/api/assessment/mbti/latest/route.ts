import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.mbti.findAll(session.id);
  const a = all[0];
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const prev = all[1] || null;
  return NextResponse.json({
    current: {
      id: a.id,
      type: a.type,
      eScore: a.eScore,
      iScore: a.iScore,
      sScore: a.sScore,
      nScore: a.nScore,
      tScore: a.tScore,
      fScore: a.fScore,
      jScore: a.jScore,
      pScore: a.pScore,
      createdAt: a.createdAt,
    },
    previous: prev
      ? {
          id: prev.id,
          type: prev.type,
          eScore: prev.eScore,
          iScore: prev.iScore,
          sScore: prev.sScore,
          nScore: prev.nScore,
          tScore: prev.tScore,
          fScore: prev.fScore,
          jScore: prev.jScore,
          pScore: prev.pScore,
          createdAt: prev.createdAt,
        }
      : null,
    totalAssessments: all.length,
    quality: a.quality || null,
  });
}

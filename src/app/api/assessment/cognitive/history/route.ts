import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.cognitive.findAll(session.id);
  const hasMore = all.length > 100;
  const list = all.slice(0, 100);
  const assessments = list.map((a) => ({
    id: a.id,
    logicScore: a.logicScore,
    logicTime: a.logicTime,
    logicCorrect: a.logicCorrect,
    logicTotal: a.logicTotal,
    memorySpan: a.memorySpan,
    memoryBackwardSpan: a.memoryBackwardSpan || 0,
    memoryCorrect: a.memoryCorrect,
    memoryTotal: a.memoryTotal,
    speedScore: a.speedScore,
    speedCorrect: a.speedCorrect,
    speedTotal: a.speedTotal,
    overallScore: a.overallScore,
    iqEstimate: a.iqEstimate,
    verbalScore: a.verbalScore || 0,
    verbalCorrect: a.verbalCorrect || 0,
    verbalTotal: a.verbalTotal || 0,
    numericalScore: a.numericalScore || 0,
    numericalCorrect: a.numericalCorrect || 0,
    numericalTotal: a.numericalTotal || 0,
    createdAt: a.createdAt,
  }));
  return NextResponse.json({ assessments, count: all.length, hasMore });
}

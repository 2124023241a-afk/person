import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { getRetakeInfo } from "@/lib/retake";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.cognitive.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });
  const all = db.cognitive.findAll(session.id);
  const prev = all.length > 1 ? all[1] : null;
  const user = db.users.findById(session.id);

  return NextResponse.json({
    current: {
      id: a.id, logicScore: a.logicScore, logicCorrect: a.logicCorrect, logicTotal: a.logicTotal, logicTime: a.logicTime,
      memorySpan: a.memorySpan, memoryBackwardSpan: a.memoryBackwardSpan || 0, memoryCorrect: a.memoryCorrect, memoryTotal: a.memoryTotal,
      speedScore: a.speedScore, speedCorrect: a.speedCorrect, speedTotal: a.speedTotal,
      overallScore: a.overallScore, iqEstimate: a.iqEstimate, createdAt: a.createdAt,
      verbalScore: a.verbalScore || 0, verbalCorrect: a.verbalCorrect || 0, verbalTotal: a.verbalTotal || 0,
      numericalScore: a.numericalScore || 0, numericalCorrect: a.numericalCorrect || 0, numericalTotal: a.numericalTotal || 0,
    },
    previous: prev ? {
      id: prev.id, logicScore: prev.logicScore, logicCorrect: prev.logicCorrect, logicTotal: prev.logicTotal,
      memorySpan: prev.memorySpan, memoryBackwardSpan: prev.memoryBackwardSpan || 0, memoryCorrect: prev.memoryCorrect, memoryTotal: prev.memoryTotal,
      speedScore: prev.speedScore, speedCorrect: prev.speedCorrect, speedTotal: prev.speedTotal,
      overallScore: prev.overallScore, iqEstimate: prev.iqEstimate, createdAt: prev.createdAt,
      verbalScore: prev.verbalScore || 0, verbalCorrect: prev.verbalCorrect || 0, verbalTotal: prev.verbalTotal || 0,
      numericalScore: prev.numericalScore || 0, numericalCorrect: prev.numericalCorrect || 0, numericalTotal: prev.numericalTotal || 0,
    } : null,
    totalAssessments: all.length,
    samplePercentile: db.cognitive.percentileOf("overallScore", a.overallScore ?? 0),
    sampleSize: db.cognitive.countAll(),
    iqRange: [Math.max(70, (a.iqEstimate || 0) - 10), Math.min(140, (a.iqEstimate || 0) + 10)],
    retake: getRetakeInfo(a.createdAt, user?.plan === "pro"),
    quality: a.quality || null,
  });
}

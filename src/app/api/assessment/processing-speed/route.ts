import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeProcessingSpeedScores } from "@/lib/processing-speed-score";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const num = (v: unknown, min = 0, max = Number.POSITIVE_INFINITY) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : null;
  };
  const total = num(body?.total, 1, 200);
  const correct = num(body?.correct, 0, total ?? 0);
  const avgResponseTime = num(body?.avgResponseTime, 0, 60000);
  const rtSd = num(body?.rtSd, 0, 60000);
  if (total == null || correct == null || avgResponseTime == null || rtSd == null) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
  const scores = computeProcessingSpeedScores({ correct, total, avgResponseTime, rtSd });
  const saved = db.processingSpeed.save({
    ...scores,
    userId: session.id,
    quality: { valid: true, warnings: [], lowVarianceDimensions: [], attentionChecksFailed: 0, contradictoryDimensions: [] },
  });
  return NextResponse.json({ id: saved.id, ...scores });
}

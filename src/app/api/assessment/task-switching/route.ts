import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeTaskSwitchingScores } from "@/lib/task-switching-score";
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
  const switchTrials = num(body?.switchTrials, 0, total ?? 0);
  const switchCorrect = num(body?.switchCorrect, 0, switchTrials ?? 0);
  const repeatCorrect = num(body?.repeatCorrect, 0, (total ?? 0) - (switchTrials ?? 0));
  const switchCost = num(body?.switchCost, 0, 60000);
  if (total == null || correct == null || avgResponseTime == null || switchTrials == null || switchCorrect == null || repeatCorrect == null || switchCost == null) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
  const scores = computeTaskSwitchingScores({
    correct,
    total,
    avgResponseTime,
    switchTrials,
    repeatTrials: total - switchTrials,
    switchCorrect,
    repeatCorrect,
    switchCost,
  });
  const saved = db.taskSwitching.save({
    ...scores,
    userId: session.id,
    quality: { valid: true, warnings: [], lowVarianceDimensions: [], attentionChecksFailed: 0, contradictoryDimensions: [] },
  });
  return NextResponse.json({ id: saved.id, ...scores });
}

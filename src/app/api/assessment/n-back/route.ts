import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeNBackScores } from "@/lib/nback-score";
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
  const hits = num(body?.hits, 0, total ?? 0);
  const signals = num(body?.signals, 1, total ?? 0);
  const falseAlarms = num(body?.falseAlarms, 0, total ?? 0);
  const noises = num(body?.noises, 1, total ?? 0);
  const avgResponseTime = num(body?.avgResponseTime, 0, 60000);
  if (total == null || correct == null || hits == null || signals == null || falseAlarms == null || noises == null || avgResponseTime == null) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
  const scores = computeNBackScores({ correct, total, hits, signals, falseAlarms, noises, avgResponseTime });
  const saved = db.nBack.save({ ...scores, userId: session.id, quality: { valid: true, warnings: [], lowVarianceDimensions: [], attentionChecksFailed: 0, contradictoryDimensions: [] } });
  return NextResponse.json({ id: saved.id, ...scores });
}

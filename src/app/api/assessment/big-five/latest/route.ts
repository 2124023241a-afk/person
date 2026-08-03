import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { buildNormInfo, percentileFor, toPercentile } from "@/lib/norms";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.bigFive.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });

  const allCompleted = db.bigFive.findAll(session.id);
  const prev = allCompleted.length > 1 ? allCompleted[1] : null;
  const norm = buildNormInfo(db.bigFive.countAll());

  const dims = ["openness", "conscientiousness", "extraversion", "agreeableness", "neuroticism"] as const;
  const percentiles: Record<string,number> = {};
  const prevPercentiles: Record<string,number> = {};
  const currentScores = a as unknown as Record<string, number>;
  const previousScores = prev ? (prev as unknown as Record<string, number>) : null;
  for (const d of dims) {
    const raw = currentScores[d] || 3;
    const theoretical = toPercentile(d === "neuroticism" ? 6 - raw : raw);
    percentiles[d] = percentileFor(db.bigFive, d, raw, norm, theoretical, d === "neuroticism");
    if (previousScores) {
      const prevRaw = previousScores[d] || 3;
      const prevTheoretical = toPercentile(d === "neuroticism" ? 6 - prevRaw : prevRaw);
      prevPercentiles[d] = percentileFor(db.bigFive, d, prevRaw, norm, prevTheoretical, d === "neuroticism");
    }
  }

  return NextResponse.json({
    current: { id: a.id, openness:a.openness, conscientiousness:a.conscientiousness, extraversion:a.extraversion, agreeableness:a.agreeableness, neuroticism:a.neuroticism, createdAt:a.createdAt },
    previous: prev ? { id: prev.id, openness:prev.openness, conscientiousness:prev.conscientiousness, extraversion:prev.extraversion, agreeableness:prev.agreeableness, neuroticism:prev.neuroticism, createdAt:prev.createdAt } : null,
    percentiles,
    previousPercentiles: prev ? prevPercentiles : null,
    totalAssessments: allCompleted.length,
    norm,
    quality: a.quality || null,
  });
}

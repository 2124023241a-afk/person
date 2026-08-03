import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { buildNormInfo, percentileFor, toPercentile } from "@/lib/norms";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const a = db.mi.findLatest(session.id);
  if (!a) return NextResponse.json({ error: "No assessment" }, { status: 404 });

  const allCompleted = db.mi.findAll(session.id);
  const prev = allCompleted.length > 1 ? allCompleted[1] : null;
  const norm = buildNormInfo(db.mi.countAll());

  const dims = ["linguistic", "logicalMathematical", "spatial", "musical", "bodilyKinesthetic", "interpersonal", "intrapersonal", "naturalistic"] as const;
  const percentiles: Record<string,number> = {};
  const prevPercentiles: Record<string,number> = {};
  const currentScores = a as unknown as Record<string, number>;
  const previousScores = prev ? (prev as unknown as Record<string, number>) : null;
  for (const d of dims) {
    percentiles[d] = percentileFor(db.mi, d, currentScores[d] || 3, norm, toPercentile(currentScores[d] || 3));
    if (previousScores) prevPercentiles[d] = percentileFor(db.mi, d, previousScores[d] || 3, norm, toPercentile(previousScores[d] || 3));
  }

  return NextResponse.json({
    current: { id: a.id, linguistic:a.linguistic, logicalMathematical:a.logicalMathematical, spatial:a.spatial, musical:a.musical, bodilyKinesthetic:a.bodilyKinesthetic, interpersonal:a.interpersonal, intrapersonal:a.intrapersonal, naturalistic:a.naturalistic, createdAt:a.createdAt },
    previous: prev ? { id: prev.id, linguistic:prev.linguistic, logicalMathematical:prev.logicalMathematical, spatial:prev.spatial, musical:prev.musical, bodilyKinesthetic:prev.bodilyKinesthetic, interpersonal:prev.interpersonal, intrapersonal:prev.intrapersonal, naturalistic:prev.naturalistic, createdAt:prev.createdAt } : null,
    percentiles,
    previousPercentiles: prev ? prevPercentiles : null,
    totalAssessments: allCompleted.length,
    norm,
    quality: a.quality || null,
  });
}

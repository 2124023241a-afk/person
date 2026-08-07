import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkResponseQuality } from "@/lib/norms";
import { computeInterpersonalScores } from "@/lib/interpersonal-score";
import { CONFLICT_STYLES, EMPATHY_SUBSCALES, INTERPERSONAL_ITEMS } from "@/lib/questions/interpersonal";
import { validateRecordAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const answers = body && typeof body === "object" ? (body.answers as Record<string, number> | undefined) : undefined;
  const validated = validateRecordAnswers(
    answers,
    INTERPERSONAL_ITEMS.map((item) => ({ id: item.id, min: 1, max: 5 }))
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });

  const scores = computeInterpersonalScores(validated.values as Record<number, number>);
  const qualityAnswers = INTERPERSONAL_ITEMS.map((item) => ({
    dimension: item.group === "attention" ? "attention" : (item.subscale || item.style || "conflict"),
    score: validated.values[String(item.id)],
    rawScore: validated.values[String(item.id)],
    reversed: !!item.reversed,
    attentionCheck: !!item.attentionCheck,
    expectedScore: item.expectedValue,
  }));
  const dimensions = [
    ...EMPATHY_SUBSCALES.map((s) => s.key),
    ...CONFLICT_STYLES.map((s) => s.key),
  ];
  const quality = checkResponseQuality(qualityAnswers, dimensions);
  const saved = db.interpersonal.save({ ...scores, userId: session.id, quality: JSON.stringify(quality) });
  return NextResponse.json({ id: saved.id, dominantStyle: saved.dominantStyle });
}

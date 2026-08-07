import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkResponseQuality } from "@/lib/norms";
import { computeWellbeingScores } from "@/lib/wellbeing-score";
import { WELLBEING_ITEMS } from "@/lib/questions/wellbeing";
import { validateRecordAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const answers = body && typeof body === "object" ? (body.answers as Record<string, number> | undefined) : undefined;
  const bounds = WELLBEING_ITEMS.map((item) => ({
    id: item.id,
    min: item.scale === "freq0-4" ? 0 : 1,
    max: item.scale === "freq0-4" ? 4 : item.scale === "agree1-7" ? 7 : 5,
  }));
  const validated = validateRecordAnswers(answers, bounds);
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });

  const scores = computeWellbeingScores(validated.values as Record<number, number>);
  const qualityAnswers = WELLBEING_ITEMS.map((item) => ({
    dimension: item.group === "attention" ? "attention" : item.group,
    score: validated.values[String(item.id)],
    rawScore: validated.values[String(item.id)],
    reversed: !!item.reversed,
    attentionCheck: !!item.attentionCheck,
    expectedScore: item.expectedValue,
  }));
  const quality = checkResponseQuality(qualityAnswers, ["stress", "satisfaction", "meaning", "affect"]);
  const saved = db.wellbeing.save({ ...scores, userId: session.id, quality: JSON.stringify(quality) });
  return NextResponse.json({ id: saved.id, wellbeingIndex: saved.wellbeingIndex });
}

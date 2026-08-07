import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeBrainDominance } from "@/lib/brain-dominance-score";
import { BRAIN_DOMINANCE_ITEMS } from "@/lib/questions/brain-dominance";
import { checkUniformChoices } from "@/lib/norms";
import { validateRecordAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const answers = body && typeof body === "object" ? (body.answers as Record<string, number> | undefined) : undefined;
  const validated = validateRecordAnswers(
    answers,
    BRAIN_DOMINANCE_ITEMS.map((item) => ({ id: item.id, min: 1, max: 5 }))
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const scores = computeBrainDominance(validated.values as Record<number, number>);
  const quality = checkUniformChoices(Object.values(validated.values), "brain dominance response");
  const saved = db.brainDominance.save({ ...scores, userId: session.id, quality: JSON.stringify(quality) });
  return NextResponse.json({ id: saved.id, leftScore: saved.leftScore, rightScore: saved.rightScore, type: saved.type, quality });
}

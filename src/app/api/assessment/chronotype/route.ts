import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeChronotype } from "@/lib/chronotype-score";
import { CHRONOTYPE_ITEMS } from "@/lib/questions/chronotype";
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
    CHRONOTYPE_ITEMS.map((item) => ({ id: item.id, min: 1, max: 5 }))
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const scores = computeChronotype(validated.values as Record<number, number>);
  const quality = checkUniformChoices(Object.values(validated.values), "chronotype response");
  const saved = db.chronotype.save({ ...scores, userId: session.id, quality: JSON.stringify(quality) });
  return NextResponse.json({ id: saved.id, score: saved.score, type: saved.type, quality });
}

import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeLearningStyle } from "@/lib/learning-style-score";
import { LEARNING_STYLE_ITEMS } from "@/lib/questions/learning-style";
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
    LEARNING_STYLE_ITEMS.map((item) => ({ id: item.id, min: 1, max: 5 }))
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const scores = computeLearningStyle(validated.values as Record<number, number>);
  const quality = checkUniformChoices(Object.values(validated.values), "learning style response");
  const saved = db.learningStyle.save({ ...scores, userId: session.id, quality: JSON.stringify(quality) });
  return NextResponse.json({ id: saved.id, ...scores, quality });
}

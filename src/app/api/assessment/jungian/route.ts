import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeJungianScores } from "@/lib/jungian-score";
import { jungianQuestions, type JungianFunctionKey } from "@/lib/questions/jungian";
import { validateLikertAnswers } from "@/lib/answer-validation";
import { checkResponseQuality } from "@/lib/norms";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const validated = validateLikertAnswers(body?.answers, jungianQuestions, 1, 5);
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const items = validated.items;
  const dims = ["ni", "ne", "si", "se", "ti", "te", "fi", "fe"];
  const quality = checkResponseQuality(items, dims);
  const scores = computeJungianScores(items.map((a) => ({ questionId: a.questionId, dimension: a.dimension as JungianFunctionKey, score: a.score })));
  const saved = db.jungianCognitive.save(
    {
      userId: session.id,
      completed: true,
      quality,
      ...scores,
      functionOrder: scores.functionOrder.join(","),
    },
    items
  );
  return NextResponse.json({ id: saved.id, ...scores, quality });
}

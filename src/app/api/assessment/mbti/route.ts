import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeMBTIScores } from "@/lib/mbti";
import { checkResponseQuality } from "@/lib/norms";
import { mbtiQuestions } from "@/lib/mbti";
import { validateLikertAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { answers } = await req.json();
    const validated = validateLikertAnswers(answers, mbtiQuestions, 1, 5);
    if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
    const items = validated.items;
    const quality = checkResponseQuality(
      items.map((a) => ({ dimension: a.dimension, score: a.score })),
      ["EI", "SN", "TF", "JP"]
    );
    const scores = computeMBTIScores(items);
    const assessment = db.mbti.save(
      {
        userId: session.id,
        completed: false,
        quality,
        type: scores.type,
        eScore: scores.eScore,
        iScore: scores.iScore,
        sScore: scores.sScore,
        nScore: scores.nScore,
        tScore: scores.tScore,
        fScore: scores.fScore,
        jScore: scores.jScore,
        pScore: scores.pScore,
      },
      items
    );
    db.mbti.update(assessment.id, { completed: true });
    return NextResponse.json({ id: assessment.id, type: scores.type });
  } catch (err) {
    console.error("MBTI submission failed:", err);
    return NextResponse.json({ error: "Failed to save assessment" }, { status: 500 });
  }
}

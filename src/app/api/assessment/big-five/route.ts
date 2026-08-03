import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkResponseQuality } from "@/lib/norms";
import { averageDimensions } from "@/lib/scoring";
import { bigFiveQuestions } from "@/lib/questions/big-five";
import { NextResponse } from "next/server";

interface BigFiveAnswerInput {
  questionId: number;
  dimension: string;
  score: number;
  rawScore?: number;
  reversed?: boolean;
  attentionCheck?: boolean;
  expectedScore?: number;
  [key: string]: unknown;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { answers } = await req.json() as { answers?: unknown };
  if (!answers || !Array.isArray(answers) || answers.length !== bigFiveQuestions.length) {
    return NextResponse.json({ error: bigFiveQuestions.length + " answers required" }, { status: 400 });
  }

  const items = answers as BigFiveAnswerInput[];
  const dims = ["openness","conscientiousness","extraversion","agreeableness","neuroticism"];
  const quality = checkResponseQuality(items, dims);
  const aid = db.bigFive.save({ userId: session.id, completed: false, quality }, items);
  const avg = averageDimensions(items.filter((a) => !a.attentionCheck), dims);
  db.bigFive.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id, quality });
}

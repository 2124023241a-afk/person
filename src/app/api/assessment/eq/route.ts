import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { averageDimensions } from "@/lib/scoring";
import { eqDimensions, eqQuestions } from "@/lib/questions/eq";
import { NextResponse } from "next/server";

interface EQAnswerInput {
  questionId: number;
  dimension: string;
  score: number;
  [key: string]: unknown;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { answers } = await req.json() as { answers?: unknown };
  if (!answers || !Array.isArray(answers) || answers.length !== eqQuestions.length) {
    return NextResponse.json({ error: eqQuestions.length + " answers required" }, { status: 400 });
  }

  const items = answers as EQAnswerInput[];
  const dims = eqDimensions.map((d) => d.key);
  const aid = db.eq.save({ userId: session.id, completed: false }, items);
  const avg = averageDimensions(items, dims);
  db.eq.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id });
}

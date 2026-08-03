import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { averageDimensions } from "@/lib/scoring";
import { valueDimensions, valueQuestions } from "@/lib/questions/values";
import { NextResponse } from "next/server";

interface ValuesAnswerInput {
  questionId: number;
  dimension: string;
  score: number;
  [key: string]: unknown;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { answers } = await req.json() as { answers?: unknown };
  if (!answers || !Array.isArray(answers) || answers.length !== valueQuestions.length) {
    return NextResponse.json({ error: valueQuestions.length + " answers required" }, { status: 400 });
  }

  const items = answers as ValuesAnswerInput[];
  const dims = valueDimensions.map((d) => d.key);
  const aid = db.values.save({ userId: session.id, completed: false }, items);
  const avg = averageDimensions(items, dims);
  db.values.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id });
}

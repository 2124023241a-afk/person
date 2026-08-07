import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkResponseQuality } from "@/lib/norms";
import { averageDimensions } from "@/lib/scoring";
import { miDimensions, miQuestions } from "@/lib/questions/multiple-intelligence";
import { validateLikertAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { answers } = await req.json();
  const validated = validateLikertAnswers(answers, miQuestions, 1, 5);
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const dims = miDimensions.map((d) => d.key);
  const quality = checkResponseQuality(validated.items, dims);
  const aid = db.mi.save({ userId: session.id, completed: false, quality }, validated.items);
  const avg = averageDimensions(validated.items, dims);
  db.mi.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id, quality });
}

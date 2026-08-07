import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { averageDimensions } from "@/lib/scoring";
import { eqDimensions, eqQuestions } from "@/lib/questions/eq";
import { checkResponseQuality } from "@/lib/norms";
import { validateLikertAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { answers } = await req.json() as { answers?: unknown };
  const validated = validateLikertAnswers(answers, eqQuestions, 1, 5);
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const items = validated.items;
  const dims = eqDimensions.map((d) => d.key);
  const quality = checkResponseQuality(items, dims);
  const aid = db.eq.save({ userId: session.id, completed: false, quality }, items);
  const avg = averageDimensions(items, dims);
  db.eq.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id, quality });
}

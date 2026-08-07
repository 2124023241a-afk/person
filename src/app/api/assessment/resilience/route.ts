import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkResponseQuality } from "@/lib/norms";
import { averageDimensions } from "@/lib/scoring";
import { resilienceDimensions, resilienceQuestions } from "@/lib/questions/resilience";
import { validateLikertAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

const DIMS = resilienceDimensions.map((d) => d.key);

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { answers } = await req.json() as { answers?: unknown };
  const validated = validateLikertAnswers(answers, resilienceQuestions, 1, 5);
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const items = validated.items;
  const quality = checkResponseQuality(items, DIMS);
  const aid = db.resilience.save({ userId: session.id, completed: false, quality }, items);
  const avg = averageDimensions(items.filter((a) => !a.attentionCheck), DIMS);
  db.resilience.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id, quality });
}

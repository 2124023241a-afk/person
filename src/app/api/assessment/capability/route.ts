import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { averageDimensions } from "@/lib/scoring";
import { capabilityDimensions, capabilityQuestions } from "@/lib/questions/capability";
import { checkResponseQuality } from "@/lib/norms";
import { validateLikertAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

interface BodyBaseline {
  heightCm?: number;
  weightKg?: number;
  age?: number;
  sleepHours?: number;
  exercisePerWeek?: number;
  stepsPerDay?: number;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { answers, body } = await req.json() as { answers?: unknown; body?: BodyBaseline };
  const validated = validateLikertAnswers(answers, capabilityQuestions, 1, 5);
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const items = validated.items;
  const dims = capabilityDimensions.map((d) => d.key);
  const quality = checkResponseQuality(items, dims);
  const avg = averageDimensions(items, dims);
  const aid = db.capability.save({
    userId: session.id,
    completed: false,
    quality,
    heightCm: body?.heightCm ?? null,
    weightKg: body?.weightKg ?? null,
    age: body?.age ?? null,
    sleepHours: body?.sleepHours ?? null,
    exercisePerWeek: body?.exercisePerWeek ?? null,
    stepsPerDay: body?.stepsPerDay ?? null,
  }, items);
  db.capability.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id, quality });
}

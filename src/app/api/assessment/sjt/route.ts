import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeSjtScores, SjtAnswerInput } from "@/lib/sjt-score";
import { SJT_SCENARIOS } from "@/lib/questions/sjt";
import { checkUniformChoices } from "@/lib/norms";
import { validateChoiceAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const answers = Array.isArray(body?.answers) ? (body.answers as SjtAnswerInput[]) : [];
  const validated = validateChoiceAnswers(
    answers,
    SJT_SCENARIOS,
    (a) => (Number.isInteger(Number(a.scenarioId)) ? Number(a.scenarioId) : null),
    (a, item) => {
      const option = Number(a.option);
      return Number.isInteger(option) && option >= 0 && option < (item.options?.length ?? 0);
    }
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const items = validated.items.map((a) => ({
    scenarioId: Number(a.scenarioId),
    option: Number(a.option),
  }));
  const scores = computeSjtScores(items);
  const quality = checkUniformChoices(items.map((a) => a.option), "SJT response option");
  const saved = db.sjt.save({ ...scores, ...scores.domainScores, userId: session.id, quality: JSON.stringify(quality), completed: true });
  return NextResponse.json({ id: saved.id, overallScore: saved.overallScore, quality });
}

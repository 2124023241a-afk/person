import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeDecisionScores, DecisionAnswerInput } from "@/lib/decision-score";
import { DECISION_QUESTIONS, TIME_PREFERENCE_PAIRS } from "@/lib/questions/decision";
import { checkUniformChoices } from "@/lib/norms";
import { validateChoiceAnswers } from "@/lib/answer-validation";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const answers = Array.isArray(body?.answers) ? (body.answers as DecisionAnswerInput[]) : [];
  const patientChoices = Number(body?.patientChoices);
  const validated = validateChoiceAnswers(
    answers,
    DECISION_QUESTIONS,
    (a) => (Number.isInteger(Number(a.questionId)) ? Number(a.questionId) : null),
    (a, item) => {
      const option = Number(a.option);
      const confidence = Number(a.confidence);
      return (
        Number.isInteger(option) &&
        option >= 0 &&
        option < (item.options?.length ?? 0) &&
        Number.isFinite(confidence) &&
        confidence >= 50 &&
        confidence <= 100
      );
    }
  );
  if (!validated.ok || !Number.isInteger(patientChoices) || patientChoices < 0 || patientChoices > TIME_PREFERENCE_PAIRS.length) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const items = validated.items.map((a) => ({
    questionId: Number(a.questionId),
    option: Number(a.option),
    confidence: Number(a.confidence),
  }));
  const scores = computeDecisionScores(items, Math.round(patientChoices), TIME_PREFERENCE_PAIRS.length);
  const quality = checkUniformChoices(items.map((a) => a.option), "decision response option");
  const saved = db.decision.save({ ...scores, userId: session.id, quality: JSON.stringify(quality) });
  return NextResponse.json({ id: saved.id, decisionIndex: saved.decisionIndex, quality });
}

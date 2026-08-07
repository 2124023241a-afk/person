import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeCriticalThinkingScores, CriticalThinkingAnswerInput } from "@/lib/critical-thinking-score";
import { CRITICAL_THINKING_QUESTIONS } from "@/lib/questions/critical-thinking";
import { checkForcedChoiceQuality } from "@/lib/norms";
import { validateChoiceAnswers } from "@/lib/answer-validation";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const answers = Array.isArray(body?.answers) ? (body.answers as CriticalThinkingAnswerInput[]) : [];
  const validated = validateChoiceAnswers(
    answers,
    CRITICAL_THINKING_QUESTIONS,
    (a) => (Number.isInteger(Number(a.questionId)) ? Number(a.questionId) : null),
    (a, item) => {
      const option = Number(a.option);
      return Number.isInteger(option) && option >= 0 && option < (item.options?.length ?? 0);
    }
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const items = validated.items.map((a) => ({
    questionId: Number(a.questionId),
    option: Number(a.option),
  }));
  const scores = computeCriticalThinkingScores(items);
  const quality = checkForcedChoiceQuality(items.map((a) => (a.option === 0 ? "left" : "right")));
  const saved = db.criticalThinking.save({
    ...scores,
    userId: session.id,
    quality: quality.valid
      ? null
      : JSON.stringify({
          valid: false,
          warnings: quality.warnings,
          lowVarianceDimensions: [],
          attentionChecksFailed: 0,
          contradictoryDimensions: [],
        }),
  });
  return NextResponse.json({ id: saved.id, overallScore: saved.overallScore });
}

import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeCognitiveScores, computeDigitSpanFromAttempts } from "@/lib/scoring";
import { checkCognitiveQuality } from "@/lib/norms";
import { matrixItems, numericalItems, symbolItems, verbalItems } from "@/lib/questions/cognitive";
import { getRetakeInfo } from "@/lib/retake";
import { NextResponse } from "next/server";

interface CognitiveAnswerInput {
  questionId: number;
  dimension: string;
  score: number;
  time?: number;
}

interface DigitSpanAttemptInput {
  length: number;
  backward: boolean;
  correct: boolean;
}

function countCorrect(items: CognitiveAnswerInput[], answerKey: (idx: number) => number) {
  let correct = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].score === answerKey(i)) correct++;
  }
  return correct;
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  const latest = db.cognitive.findLatest(session.id);
  const retake = getRetakeInfo(latest?.createdAt ?? null, user?.plan === "pro");
  if (!retake.allowed) {
    return NextResponse.json(
      { error: "retake-limit", retryAt: retake.retryAt, retryInDays: retake.retryInDays },
      { status: 429 }
    );
  }

  try {
    const body = await req.json().catch(() => null);
    const rawAnswers = Array.isArray(body?.answers) ? body.answers : [];
    const digitSpanAttempts = Array.isArray(body?.digitSpanAttempts) ? (body.digitSpanAttempts as DigitSpanAttemptInput[]) : [];
    const matrixTime = typeof body?.matrixTime === "number" ? body.matrixTime : 0;

    const matrix: CognitiveAnswerInput[] = rawAnswers.filter((a: CognitiveAnswerInput) => a.dimension === "matrix");
    const symbol: CognitiveAnswerInput[] = rawAnswers.filter((a: CognitiveAnswerInput) => a.dimension === "symbol");
    const verbal: CognitiveAnswerInput[] = rawAnswers.filter((a: CognitiveAnswerInput) => a.dimension === "verbal");
    const numerical: CognitiveAnswerInput[] = rawAnswers.filter((a: CognitiveAnswerInput) => a.dimension === "numerical");

    if (
      matrix.length !== matrixItems.length ||
      symbol.length !== symbolItems.length ||
      verbal.length !== verbalItems.length ||
      numerical.length !== numericalItems.length ||
      digitSpanAttempts.length === 0
    ) {
      return NextResponse.json({ error: "Invalid data: incomplete subtest answers" }, { status: 400 });
    }

    // All subtest scores are recomputed from raw answers on the server.
    const matrixCorrect = countCorrect(matrix, (i) => matrixItems[i].correctIndex);
    const matrixScore = Math.round((matrixCorrect / matrix.length) * 100);
    const digit = computeDigitSpanFromAttempts(digitSpanAttempts);
    const symbolCorrect = symbol.filter((a) => a.score === 1).length;
    const symbolScore = Math.round((symbolCorrect / symbol.length) * 100);
    const verbalCorrect = countCorrect(verbal, (i) => verbalItems[i].correctIndex);
    const verbalScore = Math.round((verbalCorrect / verbal.length) * 100);
    const numericalCorrect = countCorrect(numerical, (i) => numericalItems[i].correctIndex);
    const numericalScore = Math.round((numericalCorrect / numerical.length) * 100);

    const quality = checkCognitiveQuality(
      matrix.map((a) => a.score),
      symbol.map((a) => ({ correct: a.score === 1, time: a.time || 0 })),
      matrixItems.length,
      symbolItems.length
    );

    const subtestScores = {
      matrix: { score: matrixScore, time: matrixTime, correct: matrixCorrect, total: matrix.length },
      digitSpan: { span: digit.span, backwardSpan: digit.backwardSpan, correct: digit.correct, total: digit.total },
      symbol: { score: symbolScore, correct: symbolCorrect, total: symbol.length },
      verbal: { score: verbalScore, correct: verbalCorrect, total: verbal.length },
      numerical: { score: numericalScore, correct: numericalCorrect, total: numerical.length },
    };
    const { overallScore, iqEstimate } = computeCognitiveScores(subtestScores);

    const assessment = db.cognitive.save(
      {
        userId: session.id,
        completed: false,
        quality,
        logicScore: matrixScore,
        logicTime: matrixTime,
        logicCorrect: matrixCorrect,
        logicTotal: matrix.length,
        memorySpan: digit.span,
        memoryBackwardSpan: digit.backwardSpan,
        memoryCorrect: digit.correct,
        memoryTotal: digit.total,
        speedScore: symbolScore,
        speedCorrect: symbolCorrect,
        speedTotal: symbol.length,
        verbalScore,
        verbalCorrect,
        verbalTotal: verbal.length,
        numericalScore,
        numericalCorrect,
        numericalTotal: numerical.length,
      },
      rawAnswers
    );
    db.cognitive.update(assessment.id, { completed: true, overallScore, iqEstimate });

    return NextResponse.json({ id: assessment.id, overallScore, iqEstimate });
  } catch (err) {
    console.error("Cognitive submission failed:", err);
    return NextResponse.json({ error: "Failed to save assessment" }, { status: 500 });
  }
}

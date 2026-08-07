import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeCognitiveScores, computeDigitSpanFromAttempts } from "@/lib/scoring";
import { checkCognitiveQuality } from "@/lib/norms";
import { matrixItems, numericalItems, symbolItems, verbalItems } from "@/lib/questions/cognitive";
import { getRetakeInfo } from "@/lib/retake";
import { NextResponse } from "next/server";

interface DigitSpanAttemptInput {
  length: number;
  backward: boolean;
  correct: boolean;
}

function toInt(value: unknown): number | null {
  const n = Number(value);
  return Number.isInteger(n) ? n : null;
}

function toFinite(value: unknown): number | null {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

const matrixById = new Map(matrixItems.map((item, i) => [i + 1, item]));
const symbolById = new Map(symbolItems.map((item, i) => [i + 100, item]));
const verbalById = new Map(verbalItems.map((item, i) => [i + 1000, item]));
const numericalById = new Map(numericalItems.map((item, i) => [i + 2000, item]));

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
    const rawAnswers = Array.isArray(body?.answers) ? (body.answers as unknown[]) : [];
    const digitSpanAttempts = Array.isArray(body?.digitSpanAttempts) ? (body.digitSpanAttempts as unknown[]) : [];
    const matrixTime = Number(body?.matrixTime);

    if (
      rawAnswers.length !== matrixItems.length + symbolItems.length + verbalItems.length + numericalItems.length ||
      digitSpanAttempts.length === 0 ||
      digitSpanAttempts.length > 60 ||
      !Number.isFinite(matrixTime) ||
      matrixTime < 0
    ) {
      return NextResponse.json({ error: "Invalid data: incomplete subtest answers" }, { status: 400 });
    }

    const matrix: Array<{ questionId: number; score: number; item: (typeof matrixItems)[number] }> = [];
    const symbol: Array<{ questionId: number; correct: boolean; time: number }> = [];
    const verbal: Array<{ questionId: number; score: number; item: (typeof verbalItems)[number] }> = [];
    const numerical: Array<{ questionId: number; score: number; item: (typeof numericalItems)[number] }> = [];
    const seen = new Set<number>();

    for (const raw of rawAnswers) {
      if (!raw || typeof raw !== "object") {
        return NextResponse.json({ error: "Invalid answer" }, { status: 400 });
      }
      const a = raw as Record<string, unknown>;
      const questionId = toInt(a.questionId);
      const time = toFinite(a.time) ?? 0;
      const score = toInt(a.score);
      if (questionId === null || time < 0 || time > 60000 || seen.has(questionId)) {
        return NextResponse.json({ error: "Invalid answer" }, { status: 400 });
      }
      seen.add(questionId);

      if (a.dimension === "matrix") {
        const item = matrixById.get(questionId);
        if (!item || score === null || score < -1 || score >= item.options.length) {
          return NextResponse.json({ error: "Invalid matrix answer" }, { status: 400 });
        }
        matrix.push({ questionId, score, item });
      } else if (a.dimension === "symbol") {
        const item = symbolById.get(questionId);
        if (!item || (typeof a.same !== "boolean" && score !== 0 && score !== 1)) {
          return NextResponse.json({ error: "Invalid symbol answer" }, { status: 400 });
        }
        const correct = typeof a.same === "boolean" ? a.same === item.same : score === 1;
        symbol.push({ questionId, correct, time });
      } else if (a.dimension === "verbal") {
        const item = verbalById.get(questionId);
        if (!item || score === null || score < 0 || score >= item.options.length) {
          return NextResponse.json({ error: "Invalid verbal answer" }, { status: 400 });
        }
        verbal.push({ questionId, score, item });
      } else if (a.dimension === "numerical") {
        const item = numericalById.get(questionId);
        if (!item || score === null || score < 0 || score >= item.options.length) {
          return NextResponse.json({ error: "Invalid numerical answer" }, { status: 400 });
        }
        numerical.push({ questionId, score, item });
      } else {
        return NextResponse.json({ error: "Unknown dimension" }, { status: 400 });
      }
    }

    if (
      matrix.length !== matrixItems.length ||
      symbol.length !== symbolItems.length ||
      verbal.length !== verbalItems.length ||
      numerical.length !== numericalItems.length
    ) {
      return NextResponse.json({ error: "Invalid data: incomplete subtest answers" }, { status: 400 });
    }

    const attempts: DigitSpanAttemptInput[] = [];
    for (const raw of digitSpanAttempts) {
      if (!raw || typeof raw !== "object") {
        return NextResponse.json({ error: "Invalid digit span attempt" }, { status: 400 });
      }
      const a = raw as Record<string, unknown>;
      const length = toInt(a.length);
      if (
        length === null ||
        length < 1 ||
        length > 9 ||
        typeof a.backward !== "boolean" ||
        typeof a.correct !== "boolean"
      ) {
        return NextResponse.json({ error: "Invalid digit span attempt" }, { status: 400 });
      }
      attempts.push({ length, backward: a.backward, correct: a.correct });
    }

    const matrixCorrect = matrix.filter((a) => a.score === a.item.correctIndex).length;
    const matrixScore = Math.round((matrixCorrect / matrix.length) * 100);
    const digit = computeDigitSpanFromAttempts(attempts);
    const symbolCorrect = symbol.filter((a) => a.correct).length;
    const symbolScore = Math.round((symbolCorrect / symbol.length) * 100);
    const verbalCorrect = verbal.filter((a) => a.score === a.item.correctIndex).length;
    const verbalScore = Math.round((verbalCorrect / verbal.length) * 100);
    const numericalCorrect = numerical.filter((a) => a.score === a.item.correctIndex).length;
    const numericalScore = Math.round((numericalCorrect / numerical.length) * 100);

    const quality = checkCognitiveQuality(
      matrix.map((a) => a.score),
      symbol.map((a) => ({ correct: a.correct, time: a.time })),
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

    const canonicalAnswers = [
      ...matrix.map((a) => ({ questionId: a.questionId, dimension: "matrix", score: a.score, time: 0 })),
      ...symbol.map((a) => ({ questionId: a.questionId, dimension: "symbol", score: a.correct ? 1 : 0, time: a.time })),
      ...verbal.map((a) => ({ questionId: a.questionId, dimension: "verbal", score: a.score, time: 0 })),
      ...numerical.map((a) => ({ questionId: a.questionId, dimension: "numerical", score: a.score, time: 0 })),
    ];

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
      canonicalAnswers
    );
    db.cognitive.update(assessment.id, { completed: true, overallScore, iqEstimate });

    return NextResponse.json({ id: assessment.id, overallScore, iqEstimate });
  } catch (err) {
    console.error("Cognitive submission failed:", err);
    return NextResponse.json({ error: "Failed to save assessment" }, { status: 500 });
  }
}

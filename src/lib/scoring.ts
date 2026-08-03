export interface AnswerInput {
  dimension: string;
  score: number;
}

// Averages answer scores per dimension, rounded to 2 decimals (mirrors the
// previous data.json implementation). Missing dimensions resolve to 0.
export function averageDimensions(answers: AnswerInput[], dimensions: string[]): Record<string, number> {
  const buckets: Record<string, number[]> = {};
  for (const d of dimensions) buckets[d] = [];
  for (const a of answers) {
    if (buckets[a.dimension]) buckets[a.dimension].push(a.score);
  }
  const result: Record<string, number> = {};
  for (const d of dimensions) {
    const values = buckets[d];
    result[d] = values.length > 0 ? Math.round((values.reduce((sum, v) => sum + v, 0) / values.length) * 100) / 100 : 0;
  }
  return result;
}

export interface CognitiveSubtestScores {
  matrix?: { score?: number; time?: number; correct?: number; total?: number };
  digitSpan?: { span?: number; backwardSpan?: number; correct?: number; total?: number };
  symbol?: { score?: number; correct?: number; total?: number };
  verbal?: { score?: number; correct?: number; total?: number };
  numerical?: { score?: number; correct?: number; total?: number };
}

export interface DigitSpanAttempt {
  length: number;
  backward: boolean;
  correct: boolean;
}

export function computeDigitSpanFromAttempts(attempts: DigitSpanAttempt[]) {
  let span = 0;
  let backwardSpan = 0;
  let correct = 0;
  for (const a of attempts) {
    if (!a.correct) continue;
    correct++;
    if (a.backward) backwardSpan = Math.max(backwardSpan, a.length);
    else span = Math.max(span, a.length);
  }
  return { span, backwardSpan, correct, total: attempts.length };
}

// Overall percentage weights the five subtests so that reasoning, memory, and
// objective language/math performance carry more value than rapid matching:
// matrix 25%, working memory 20%, processing speed 15%, verbal 20%, numerical 20%.
export function computeCognitiveScores(subtestScores: CognitiveSubtestScores) {
  const matrixScore =
    subtestScores.matrix?.score ??
    (subtestScores.matrix?.total ? ((subtestScores.matrix.correct || 0) / subtestScores.matrix.total) * 100 : 0);
  const forwardSpan = subtestScores.digitSpan?.span || 0;
  const backwardSpan = subtestScores.digitSpan?.backwardSpan || 0;
  const digitSpanScore = forwardSpan > 0 && backwardSpan > 0
    ? ((forwardSpan / 9) * 0.6 + (backwardSpan / 8) * 0.4) * 100
    : forwardSpan > 0
      ? (forwardSpan / 9) * 100
      : subtestScores.digitSpan?.total
        ? ((subtestScores.digitSpan.correct || 0) / subtestScores.digitSpan.total) * 100
        : 0;
  const symbolScore =
    subtestScores.symbol?.score ??
    (subtestScores.symbol?.total ? ((subtestScores.symbol.correct || 0) / subtestScores.symbol.total) * 100 : 0);
  const verbalScore =
    subtestScores.verbal?.score ??
    (subtestScores.verbal?.total ? ((subtestScores.verbal.correct || 0) / subtestScores.verbal.total) * 100 : 0);
  const numericalScore =
    subtestScores.numerical?.score ??
    (subtestScores.numerical?.total ? ((subtestScores.numerical.correct || 0) / subtestScores.numerical.total) * 100 : 0);
  const overallScore = Math.round(
    matrixScore * 0.25 + digitSpanScore * 0.2 + symbolScore * 0.15 + verbalScore * 0.2 + numericalScore * 0.2
  );
  const iqEstimate = Math.round(70 + (overallScore / 100) * 70);
  return { overallScore, iqEstimate };
}

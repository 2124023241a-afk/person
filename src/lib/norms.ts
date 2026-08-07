function normalCDF(z: number): number {
  const absZ = Math.abs(z);
  const t = 1 / (1 + 0.2316419 * absZ);
  const d = 0.3989423 * Math.exp(-absZ * absZ / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

export function toPercentile(score: number, mean: number = 3.0, sd: number = 0.85): number {
  const z = (score - mean) / sd;
  return Math.round(normalCDF(z) * 100);
}

export type NormSource = "sample" | "theoretical";

export interface NormInfo {
  source: NormSource;
  sampleSize: number;
}

export function buildNormInfo(total: number): NormInfo {
  return { source: total >= 20 ? "sample" : "theoretical", sampleSize: total };
}

export function percentileFor(
  repo: { percentileOf(col: string, value: number): number | null },
  col: string,
  value: number,
  norm: NormInfo,
  theoretical: number,
  invert = false
): number {
  if (norm.source === "sample") {
    const p = repo.percentileOf(col, value);
    if (p !== null) return invert ? Math.max(0, 100 - p) : p;
  }
  return theoretical;
}

export interface QualityAnswer {
  dimension: string;
  score: number;
  rawScore?: number;
  reversed?: boolean;
  attentionCheck?: boolean;
  expectedScore?: number;
}

export interface QualityCheck {
  valid: boolean;
  warnings: string[];
  lowVarianceDimensions: string[];
  attentionChecksFailed: number;
  contradictoryDimensions: string[];
}
export function checkResponseQuality(answers: QualityAnswer[], dimensions: string[]): QualityCheck {
  const warnings: string[] = [];
  const lowVarianceDimensions: string[] = [];
  const contradictoryDimensions: string[] = [];

  // Scored items exclude embedded attention checks so they do not distort
  // variance estimates or dimension averages.
  const scored = answers.filter(a => !a.attentionCheck);

  // 1. Attention checks: instructed-response items that verify careful reading.
  const attention = answers.filter(a => a.attentionCheck);
  let failedChecks = 0;
  for (const a of attention) {
    const raw = a.rawScore ?? a.score;
    if (a.expectedScore != null && raw !== a.expectedScore) failedChecks++;
  }
  if (failedChecks > 0) {
    warnings.push(failedChecks + " attention check(s) were answered incorrectly. Please read each statement carefully.");
  }

  // 2. Reverse-item consistency: within each dimension, answers to reversed
  //    items should be the mirror image of answers to normal items. Large
  //    average discrepancies signal contradictory or careless responding.
  for (const dim of dimensions) {
    const normal = scored.filter(a => a.dimension === dim && !a.reversed).map(a => a.rawScore ?? a.score);
    const reversed = scored.filter(a => a.dimension === dim && a.reversed).map(a => a.rawScore ?? a.score);
    if (normal.length === 0 || reversed.length === 0) continue;
    let discrepancySum = 0;
    let pairs = 0;
    for (const n of normal) {
      for (const r of reversed) {
        discrepancySum += Math.abs(n - (6 - r));
        pairs++;
      }
    }
    const meanDiscrepancy = discrepancySum / pairs;
    if (meanDiscrepancy >= 2.5) {
      contradictoryDimensions.push(dim);
      warnings.push("Contradictory responses detected in " + dim + ": answers to reverse-scored items conflict with other answers in that dimension.");
    }
  }

  // 3. Straight-lining: low variance within a dimension.
  for (const dim of dimensions) {
    const dimAnswers = scored.filter(a => a.dimension === dim).map(a => a.score);
    if (dimAnswers.length === 0) continue;
    const mean = dimAnswers.reduce((a, b) => a + b, 0) / dimAnswers.length;
    const variance = dimAnswers.reduce((sum, v) => sum + (v - mean) * (v - mean), 0) / dimAnswers.length;
    const sd = Math.sqrt(variance);
    if (sd < 0.45) {
      lowVarianceDimensions.push(dim);
      warnings.push("Low response variance in " + dim + ". Responses may not be reliable.");
    }
  }

  // 4. Very limited overall response range.
  const allScores = scored.map(a => a.score);
  const uniqueScores = new Set(allScores);
  if (uniqueScores.size <= 2) {
    warnings.push("Very limited range of responses detected. Assessment validity may be low.");
  }

  return {
    valid: warnings.length === 0,
    warnings,
    lowVarianceDimensions,
    attentionChecksFailed: failedChecks,
    contradictoryDimensions,
  };
}

export function checkCognitiveQuality(
  matrixAnswers: number[],
  symbolAnswers: Array<{ correct: boolean; time: number }>,
  matrixTotal: number,
  symbolTotal: number
): QualityCheck {
  const warnings: string[] = [];

  if (matrixAnswers.length > 0 && matrixAnswers.every((a) => a === -1)) {
    warnings.push("All matrix reasoning items timed out. Results may not reflect your reasoning ability.");
  }
  if (matrixAnswers.length < matrixTotal) {
    warnings.push("Some matrix items were skipped before submission.");
  }

  const times = symbolAnswers.map((a) => a.time);
  if (times.length > 0) {
    const timeouts = times.filter((t) => t >= 3000).length;
    if (timeouts / times.length > 0.6) {
      warnings.push("Most symbol items timed out. Processing speed results may be unreliable.");
    }
    const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
    if (avgTime < 250) {
      warnings.push("Responses were unusually fast. Check that you saw each item before answering.");
    }
  }
  if (symbolAnswers.length < symbolTotal) {
    warnings.push("Some symbol items were skipped before submission.");
  }

  return {
    valid: warnings.length === 0,
    warnings,
    lowVarianceDimensions: [],
    attentionChecksFailed: 0,
    contradictoryDimensions: [],
  };
}

export interface ForcedChoiceQualityResult {
  valid: boolean;
  warnings: string[];
}

export function checkForcedChoiceQuality(sides: Array<"left" | "right">): ForcedChoiceQualityResult {
  const warnings: string[] = [];
  if (sides.length > 0 && sides.every((side) => side === "left")) {
    warnings.push("Every answer chose the left option. Results may not reflect your real preference.");
  } else if (sides.length > 0 && sides.every((side) => side === "right")) {
    warnings.push("Every answer chose the right option. Results may not reflect your real preference.");
  }
  return { valid: warnings.length === 0, warnings };
}

export function checkUniformChoices(choices: Array<string | number>, label: string): ForcedChoiceQualityResult {
  const warnings: string[] = [];
  if (choices.length > 1 && choices.every((c) => c === choices[0])) {
    warnings.push(`Every answer selected the same option (${label}). Results may not reflect your real preference.`);
  }
  return { valid: warnings.length === 0, warnings };
}

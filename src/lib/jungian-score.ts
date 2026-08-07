import type { JungianFunctionKey } from "./questions/jungian.ts";

export interface JungianAnswerInput {
  questionId: number;
  dimension: JungianFunctionKey;
  score: number;
}

export interface JungianScores {
  ni: number;
  ne: number;
  si: number;
  se: number;
  ti: number;
  te: number;
  fi: number;
  fe: number;
  dominant: JungianFunctionKey;
  secondary: JungianFunctionKey;
  blindSpot: JungianFunctionKey;
  functionOrder: JungianFunctionKey[];
  introvertedScore: number;
  extravertedScore: number;
  perceivingScore: number;
  judgingScore: number;
}

const KEYS: JungianFunctionKey[] = ["ni", "ne", "si", "se", "ti", "te", "fi", "fe"];

export function computeJungianScores(answers: JungianAnswerInput[]): JungianScores {
  const sums: Record<JungianFunctionKey, number> = { ni: 0, ne: 0, si: 0, se: 0, ti: 0, te: 0, fi: 0, fe: 0 };
  const counts: Record<JungianFunctionKey, number> = { ni: 0, ne: 0, si: 0, se: 0, ti: 0, te: 0, fi: 0, fe: 0 };
  for (const answer of answers) {
    if (!KEYS.includes(answer.dimension)) continue;
    const score = Math.max(1, Math.min(5, Number(answer.score) || 3));
    sums[answer.dimension] += score;
    counts[answer.dimension] += 1;
  }
  const scores = {} as Record<JungianFunctionKey, number>;
  for (const key of KEYS) {
    scores[key] = counts[key] > 0 ? Math.round((sums[key] / counts[key]) * 20) : 50;
  }
  const order = [...KEYS].sort((a, b) => scores[b] - scores[a]);
  const introverted: JungianFunctionKey[] = ["ni", "si", "ti", "fi"];
  const perceiving: JungianFunctionKey[] = ["ni", "ne", "si", "se"];
  const extraverted: JungianFunctionKey[] = ["ne", "se", "te", "fe"];
  const judging: JungianFunctionKey[] = ["te", "ti", "fe", "fi"];
  const avg = (keys: JungianFunctionKey[]) => Math.round(keys.reduce((s, k) => s + scores[k], 0) / keys.length);
  return {
    ...scores,
    dominant: order[0],
    secondary: order[1],
    blindSpot: order[order.length - 1],
    functionOrder: order,
    introvertedScore: avg(introverted),
    extravertedScore: avg(extraverted),
    perceivingScore: avg(perceiving),
    judgingScore: avg(judging),
  };
}

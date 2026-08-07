import { SJT_DOMAINS, SJT_SCENARIOS } from "./questions/sjt.ts";

export interface SjtAnswerInput {
  scenarioId: number;
  option: number;
}

export interface SjtScores {
  overallScore: number;
  domainScores: Record<string, number>;
  strengths: string[];
  gaps: string[];
}

export function computeSjtScores(answers: SjtAnswerInput[]): SjtScores {
  const byId = new Map(SJT_SCENARIOS.map((s) => [s.id, s]));
  const correctByDomain: Record<string, { correct: number; total: number }> = {};
  for (const d of SJT_DOMAINS) correctByDomain[d.key] = { correct: 0, total: 0 };

  let correct = 0;
  for (const a of answers) {
    const s = byId.get(a.scenarioId);
    if (!s) continue;
    correctByDomain[s.domain].total += 1;
    if (a.option === s.best) {
      correct += 1;
      correctByDomain[s.domain].correct += 1;
    }
  }

  const total = Math.max(1, answers.length);
  const overallScore = Math.round((correct / total) * 100);
  const domainScores: Record<string, number> = {};
  const scores: Array<{ key: string; score: number }> = [];
  for (const d of SJT_DOMAINS) {
    const bucket = correctByDomain[d.key];
    const score = bucket.total > 0 ? Math.round((bucket.correct / bucket.total) * 100) : 0;
    domainScores[d.key] = score;
    scores.push({ key: d.key, score });
  }
  const sorted = [...scores].sort((a, b) => b.score - a.score);
  const strengths = sorted.filter((s) => s.score >= 50).slice(0, 2).map((s) => s.key);
  const gaps = [...scores].sort((a, b) => a.score - b.score).filter((s) => s.score < 50).slice(0, 2).map((s) => s.key);
  return { overallScore, domainScores, strengths, gaps };
}

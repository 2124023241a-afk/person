import { CRITICAL_THINKING_QUESTIONS } from "./questions/critical-thinking.ts";
import type { CriticalThinkingSubtest } from "./questions/critical-thinking.ts";

export interface CriticalThinkingAnswerInput {
  questionId: number;
  option: number;
}

export interface CriticalThinkingScores {
  correct: number;
  total: number;
  overallScore: number;
  assumptions: number;
  deductions: number;
  inferences: number;
  arguments: number;
}

const SUBTESTS: CriticalThinkingSubtest[] = ["assumptions", "deductions", "inferences", "arguments"];

export function computeCriticalThinkingScores(answers: CriticalThinkingAnswerInput[]): CriticalThinkingScores {
  const byId = new Map(CRITICAL_THINKING_QUESTIONS.map((q) => [q.id, q]));
  const correctBySubtest: Record<CriticalThinkingSubtest, number> = {
    assumptions: 0,
    deductions: 0,
    inferences: 0,
    arguments: 0,
  };
  const totalBySubtest: Record<CriticalThinkingSubtest, number> = {
    assumptions: 0,
    deductions: 0,
    inferences: 0,
    arguments: 0,
  };
  let correct = 0;

  for (const answer of answers) {
    const q = byId.get(answer.questionId);
    if (!q) continue;
    totalBySubtest[q.subtest] += 1;
    if (answer.option === q.correct) {
      correct += 1;
      correctBySubtest[q.subtest] += 1;
    }
  }

  const score = (subtest: CriticalThinkingSubtest) =>
    totalBySubtest[subtest] > 0 ? Math.round((correctBySubtest[subtest] / totalBySubtest[subtest]) * 100) : 0;
  const overallScore = answers.length > 0 ? Math.round((correct / answers.length) * 100) : 0;

  return {
    correct,
    total: answers.length,
    overallScore,
    assumptions: score("assumptions"),
    deductions: score("deductions"),
    inferences: score("inferences"),
    arguments: score("arguments"),
  };
}

export const CRITICAL_THINKING_SUBTEST_ORDER = SUBTESTS;

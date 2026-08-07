import { DECISION_QUESTIONS } from "./questions/decision.ts";

export interface DecisionAnswerInput {
  questionId: number;
  option: number;
  confidence: number;
}

export interface DecisionScores {
  correct: number;
  total: number;
  accuracy: number;
  avgConfidence: number;
  calibrationScore: number;
  overconfidence: number;
  patientChoices: number;
  totalChoices: number;
  timePreferenceScore: number;
  decisionIndex: number;
}

export function computeDecisionScores(
  answers: DecisionAnswerInput[],
  patientChoices: number,
  totalChoices = 7
): DecisionScores {
  const byId = new Map(DECISION_QUESTIONS.map((q) => [q.id, q]));
  let correct = 0;
  let confidenceSum = 0;
  let brierSum = 0;
  for (const a of answers) {
    const q = byId.get(a.questionId);
    if (!q) continue;
    const isCorrect = a.option === q.correct;
    if (isCorrect) correct += 1;
    const conf = Math.min(100, Math.max(50, a.confidence)) / 100;
    confidenceSum += Math.min(100, Math.max(50, a.confidence));
    brierSum += (conf - (isCorrect ? 1 : 0)) ** 2;
  }
  const total = Math.max(1, answers.length);
  const accuracy = Math.round((correct / total) * 100);
  const avgConfidence = Math.round(confidenceSum / total);
  const brier = brierSum / total;
  const calibrationScore = Math.max(0, Math.round(100 - brier * 400));
  const overconfidence = avgConfidence - accuracy;
  const timePreferenceScore = Math.round((Math.max(0, Math.min(totalChoices, patientChoices)) / totalChoices) * 100);
  const decisionIndex = Math.round(accuracy * 0.6 + calibrationScore * 0.4);
  return {
    correct,
    total,
    accuracy,
    avgConfidence,
    calibrationScore,
    overconfidence,
    patientChoices,
    totalChoices,
    timePreferenceScore,
    decisionIndex,
  };
}

import { db } from "./db.ts";
import { computeRetestStats, type RetestScoreRow, type RetestStats } from "./retest.ts";

interface AssessmentMetrics {
  key: string;
  countAll(): number;
  findAll(userId: string): unknown[];
  dims: string[];
}

export const ASSESSMENT_METRICS: AssessmentMetrics[] = [
  { key: "big-five", countAll: () => db.bigFive.countAll(), findAll: (u) => db.bigFive.findAll(u), dims: ["openness", "conscientiousness", "extraversion", "agreeableness", "neuroticism"] },
  { key: "multiple-intelligence", countAll: () => db.mi.countAll(), findAll: (u) => db.mi.findAll(u), dims: ["linguistic", "logicalMathematical", "spatial", "musical", "bodilyKinesthetic", "interpersonal", "intrapersonal", "naturalistic"] },
  { key: "cognitive", countAll: () => db.cognitive.countAll(), findAll: (u) => db.cognitive.findAll(u), dims: ["overallScore", "logicScore", "memorySpan", "speedScore", "verbalScore", "numericalScore"] },
  { key: "values", countAll: () => db.values.countAll(), findAll: (u) => db.values.findAll(u), dims: ["selfDirection", "stimulation", "hedonism", "achievement", "power", "security", "conformity", "tradition", "benevolence", "universalism"] },
  { key: "eq", countAll: () => db.eq.countAll(), findAll: (u) => db.eq.findAll(u), dims: ["selfAwareness", "emotionRegulation", "empathy", "communication", "conflictResolution", "collaboration"] },
  { key: "capability", countAll: () => db.capability.countAll(), findAll: (u) => db.capability.findAll(u), dims: ["strength", "endurance", "flexibility", "coordination", "vocabulary", "expression", "comprehension", "planning", "focus", "collaboration", "adaptability"] },
  { key: "mbti", countAll: () => db.mbti.countAll(), findAll: (u) => db.mbti.findAll(u), dims: ["eScore", "iScore", "sScore", "nScore", "tScore", "fScore", "jScore", "pScore"] },
  { key: "resilience", countAll: () => db.resilience.countAll(), findAll: (u) => db.resilience.findAll(u), dims: ["growthMindset", "learningAgility", "resilience", "perseverance"] },
  { key: "lifestyle", countAll: () => db.lifestyle.countAll(), findAll: (u) => db.lifestyle.findAll(u), dims: ["sleepScore", "activityScore", "recoveryScore", "loadScore", "energyIndex"] },
  { key: "financial", countAll: () => db.financial.countAll(), findAll: (u) => db.financial.findAll(u), dims: ["bufferScore", "cashflowScore", "protectionScore", "progressScore", "financialHealthIndex"] },
  { key: "decision", countAll: () => db.decision.countAll(), findAll: (u) => db.decision.findAll(u), dims: ["decisionIndex", "accuracy", "calibrationScore", "overconfidence", "timePreferenceScore"] },
  { key: "critical-thinking", countAll: () => db.criticalThinking.countAll(), findAll: (u) => db.criticalThinking.findAll(u), dims: ["overallScore", "assumptions", "deductions", "inferences", "arguments"] },
  { key: "disc", countAll: () => db.disc.countAll(), findAll: (u) => db.disc.findAll(u), dims: ["d", "i", "s", "c"] },
  { key: "sjt", countAll: () => db.sjt.countAll(), findAll: (u) => db.sjt.findAll(u), dims: ["overallScore", "communicationScore", "conflictScore", "executionScore", "collaborationScore", "customerScore", "delegationScore"] },
  { key: "wellbeing", countAll: () => db.wellbeing.countAll(), findAll: (u) => db.wellbeing.findAll(u), dims: ["wellbeingIndex", "stressScore", "satisfactionScore", "meaningScore", "emotionalBalance"] },
  { key: "interpersonal", countAll: () => db.interpersonal.countAll(), findAll: (u) => db.interpersonal.findAll(u), dims: ["empathyPerspectiveTaking", "empathyEmpathicConcern", "empathyPersonalDistress", "empathyFantasy", "empathyBalance", "conflictCompeting", "conflictCollaborating", "conflictCompromising", "conflictAvoiding", "conflictAccommodating"] },
  { key: "risk", countAll: () => db.risk.countAll(), findAll: (u) => db.risk.findAll(u), dims: ["overallScore", "financialScore", "healthScore", "recreationalScore", "socialScore", "ethicalScore"] },
  { key: "cognitive-lab", countAll: () => db.cognitiveLab.countAll(), findAll: (u) => db.cognitiveLab.findAll(u), dims: ["overallScore", "stroopScore", "sartScore", "reasoningScore"] },
  { key: "chronotype", countAll: () => db.chronotype.countAll(), findAll: (u) => db.chronotype.findAll(u), dims: ["score"] },
  { key: "brain-dominance", countAll: () => db.brainDominance.countAll(), findAll: (u) => db.brainDominance.findAll(u), dims: ["leftScore", "rightScore"] },
  { key: "learning-style", countAll: () => db.learningStyle.countAll(), findAll: (u) => db.learningStyle.findAll(u), dims: ["visualScore", "auditoryScore", "kinestheticScore"] },
  { key: "character-strengths", countAll: () => db.characterStrengths.countAll(), findAll: (u) => db.characterStrengths.findAll(u), dims: ["creativity", "curiosity", "judgment", "loveOfLearning", "perspective", "bravery", "perseverance", "honesty", "zest", "love", "kindness", "socialIntelligence", "teamwork", "fairness", "leadership", "forgiveness", "humility", "prudence", "selfRegulation", "appreciationOfBeauty", "gratitude", "hope", "humor", "spirituality"] },
  { key: "n-back", countAll: () => db.nBack.countAll(), findAll: (u) => db.nBack.findAll(u), dims: ["score", "accuracy", "dPrime", "avgResponseTime"] },
  { key: "processing-speed", countAll: () => db.processingSpeed.countAll(), findAll: (u) => db.processingSpeed.findAll(u), dims: ["score", "accuracy", "speedScore", "consistencyScore", "avgResponseTime", "rtSd"] },
  { key: "task-switching", countAll: () => db.taskSwitching.countAll(), findAll: (u) => db.taskSwitching.findAll(u), dims: ["score", "accuracy", "switchAccuracy", "repeatAccuracy", "switchCost", "speedScore", "efficiencyScore"] },
  { key: "jungian", countAll: () => db.jungianCognitive.countAll(), findAll: (u) => db.jungianCognitive.findAll(u), dims: ["ni", "ne", "si", "se", "ti", "te", "fi", "fe", "introvertedScore", "extravertedScore", "perceivingScore", "judgingScore"] },
];

export function assessmentSampleCounts(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const metric of ASSESSMENT_METRICS) out[metric.key] = metric.countAll();
  return out;
}

export function assessmentRetestStats(): Record<string, RetestStats> {
  const users = db.users.list();
  const out: Record<string, RetestStats> = {};
  for (const metric of ASSESSMENT_METRICS) {
    const histories: RetestScoreRow[][] = [];
    for (const user of users) {
      const rows = metric.findAll(user.id) as Array<{ createdAt: string; [key: string]: unknown }>;
      if (rows.length >= 2) {
        histories.push(rows.map((r) => ({
          createdAt: r.createdAt,
          scores: Object.fromEntries(
            metric.dims
              .filter((dim) => typeof r[dim] === "number" && Number.isFinite(r[dim] as number))
              .map((dim) => [dim, r[dim] as number])
          ),
        })));
      }
    }
    out[metric.key] = computeRetestStats(histories);
  }
  return out;
}

const VALIDATION_CACHE_TTL_MS = 60 * 1000;
let validationCache: {
  at: number;
  samples: Record<string, number>;
  retest: Record<string, RetestStats>;
} | null = null;

export function getValidationSnapshot() {
  const now = Date.now();
  if (validationCache && now - validationCache.at < VALIDATION_CACHE_TTL_MS) {
    return validationCache;
  }
  validationCache = {
    at: now,
    samples: assessmentSampleCounts(),
    retest: assessmentRetestStats(),
  };
  return validationCache;
}

export function clearValidationSnapshotCache() {
  validationCache = null;
}

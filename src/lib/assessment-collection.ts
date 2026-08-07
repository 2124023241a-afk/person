import { db } from "./db.ts";

interface AssessmentRepoLike {
  findLatest(userId: string): unknown;
  findAll(userId: string): Array<{ createdAt: string }>;
}

export const ASSESSMENT_REPOS: Array<{ key: string; repo: AssessmentRepoLike }> = [
  { key: "bigFive", repo: db.bigFive },
  { key: "multipleIntelligence", repo: db.mi },
  { key: "cognitive", repo: db.cognitive },
  { key: "values", repo: db.values },
  { key: "eq", repo: db.eq },
  { key: "capability", repo: db.capability },
  { key: "mbti", repo: db.mbti },
  { key: "resilience", repo: db.resilience },
  { key: "lifestyle", repo: db.lifestyle },
  { key: "financial", repo: db.financial },
  { key: "decision", repo: db.decision },
  { key: "criticalThinking", repo: db.criticalThinking },
  { key: "disc", repo: db.disc },
  { key: "sjt", repo: db.sjt },
  { key: "wellbeing", repo: db.wellbeing },
  { key: "interpersonal", repo: db.interpersonal },
  { key: "risk", repo: db.risk },
  { key: "cognitiveLab", repo: db.cognitiveLab },
  { key: "chronotype", repo: db.chronotype },
  { key: "brainDominance", repo: db.brainDominance },
  { key: "learningStyle", repo: db.learningStyle },
  { key: "characterStrengths", repo: db.characterStrengths },
  { key: "nBack", repo: db.nBack },
  { key: "processingSpeed", repo: db.processingSpeed },
  { key: "taskSwitching", repo: db.taskSwitching },
  { key: "jungian", repo: db.jungianCognitive },
];

export function completedAssessmentStatus(userId: string): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const { key, repo } of ASSESSMENT_REPOS) out[key] = Boolean(repo.findLatest(userId));
  return out;
}

export function userAssessments(userId: string): Record<string, unknown[]> {
  const out: Record<string, unknown[]> = {};
  for (const { key, repo } of ASSESSMENT_REPOS) out[key] = repo.findAll(userId) as unknown[];
  return out;
}

export function assessmentHistoryRepos(): Array<{ findAll(userId: string): Array<{ createdAt: string }> }> {
  return ASSESSMENT_REPOS.map(({ repo }) => repo);
}

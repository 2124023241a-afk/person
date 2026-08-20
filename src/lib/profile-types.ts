export interface AssessmentRow {
  key: string;
  labelEn: string;
  labelZh: string;
  done: boolean;
  score: number;
  trend: number | null;
  level: "high" | "medium" | "low";
  href: string;
}

export interface TalentRow {
  key: string;
  nameEn: string;
  nameZh: string;
  fitScore: number;
}

export interface ResilienceData {
  done: boolean;
  growthMindset: number;
  learningAgility: number;
  resilience: number;
  perseverance: number;
}

export interface LifestyleData {
  done: boolean;
  energyIndex: number;
  sleepScore: number;
  activityScore: number;
  recoveryScore: number;
  loadScore: number;
}

export interface FinancialData {
  done: boolean;
  financialHealthIndex: number;
  bufferScore: number;
  cashflowScore: number;
  protectionScore: number;
  progressScore: number;
}

export interface DecisionData {
  done: boolean;
  decisionIndex: number;
  accuracy: number;
  calibrationScore: number;
  timePreferenceScore: number;
}

export interface SjtData {
  done: boolean;
  overallScore: number;
}

export interface CriticalThinkingData {
  done: boolean;
  overallScore: number;
}

export interface DiscData {
  done: boolean;
  dominant: string;
  d: number;
  i: number;
  s: number;
  c: number;
  balance: number;
}

export interface WellbeingData {
  done: boolean;
  wellbeingIndex: number;
  stressScore: number;
  satisfactionScore: number;
  meaningScore: number;
  emotionalBalance: number;
}

export interface InterpersonalData {
  done: boolean;
  empathyBalance: number;
  dominantStyle: string;
  styleBalance: number;
}

export interface RiskData {
  done: boolean;
  overallScore: number;
  financialScore: number;
  healthScore: number;
  socialScore: number;
}

export interface CognitiveLabData {
  done: boolean;
  overallScore: number;
}

export interface NBackData {
  done: boolean;
  score: number;
}

export interface ProcessingSpeedData {
  done: boolean;
  score: number;
}

export interface TaskSwitchingData {
  done: boolean;
  score: number;
}

export interface ChronotypeData {
  done: boolean;
  score: number;
  type: string;
}

export interface BrainDominanceData {
  done: boolean;
  leftScore: number;
  rightScore: number;
  type: string;
}

export interface LearningStyleData {
  done: boolean;
  visualScore: number;
  auditoryScore: number;
  kinestheticScore: number;
  type: string;
}

export interface CharacterStrengthsData {
  done: boolean;
  top: Array<{ labelEn: string; labelZh: string; labelJa: string; score: number }>;
}

export interface OverviewData {
  user: { name: string; email: string; plan: "free" | "pro"; isTrial?: boolean; trialEndsAt?: string | null; stripeStatus?: string | null; creemStatus?: string | null };
  completion: { sixDone: number; mbtiDone: boolean };
  overallScore: number | null;
  pillars: Array<{ key: string; score: number; available: boolean }>;
  assessments: AssessmentRow[];
  mbti: { type: string } | null;
  resilience: ResilienceData;
  lifestyle: LifestyleData;
  financial: FinancialData;
  decision: DecisionData;
  sjt: SjtData;
  criticalThinking: CriticalThinkingData;
  disc: DiscData;
  wellbeing: WellbeingData;
  interpersonal: InterpersonalData;
  risk: RiskData;
  cognitiveLab: CognitiveLabData;
  nBack: NBackData;
  processingSpeed: ProcessingSpeedData;
  taskSwitching: TaskSwitchingData;
  jungian: { done: boolean; dominant: string; secondary: string; blindSpot: string; functionOrder: string };
  chronotype: ChronotypeData;
  brainDominance: BrainDominanceData;
  learningStyle: LearningStyleData;
  characterStrengths: CharacterStrengthsData;
  talent: TalentRow[];
  growth: { inProgress: number; done: number; saved: number };
  shareActive: boolean;
}

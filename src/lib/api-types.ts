import type { NormInfo } from "./norms";

export interface BigFiveAssessment {
  id: string;
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
  createdAt: string;
}

export interface MIAssessment {
  id: string;
  linguistic: number;
  logicalMathematical: number;
  spatial: number;
  musical: number;
  bodilyKinesthetic: number;
  interpersonal: number;
  intrapersonal: number;
  naturalistic: number;
  createdAt: string;
}

export interface CognitiveAssessment {
  id: string;
  logicScore: number;
  logicTime: number;
  logicCorrect: number;
  logicTotal: number;
  memorySpan: number;
  memoryBackwardSpan: number;
  memoryCorrect: number;
  memoryTotal: number;
  speedScore: number;
  speedCorrect: number;
  speedTotal: number;
  overallScore: number;
  iqEstimate: number;
  verbalScore: number;
  verbalCorrect: number;
  verbalTotal: number;
  numericalScore: number;
  numericalCorrect: number;
  numericalTotal: number;
  createdAt: string;
}

export interface ValuesAssessment {
  id: string;
  selfDirection: number;
  stimulation: number;
  hedonism: number;
  achievement: number;
  power: number;
  security: number;
  conformity: number;
  tradition: number;
  benevolence: number;
  universalism: number;
  createdAt: string;
}

export interface EQAssessment {
  id: string;
  selfAwareness: number;
  emotionRegulation: number;
  empathy: number;
  communication: number;
  conflictResolution: number;
  collaboration: number;
  createdAt: string;
}

export interface ResilienceAssessment {
  id: string;
  growthMindset: number;
  learningAgility: number;
  resilience: number;
  perseverance: number;
  createdAt: string;
}

export interface LifestyleAssessment {
  id: string;
  sleepHours: number;
  sleepQuality: number;
  sleepRegular: number;
  exerciseDays: number;
  moderateMinutes: number;
  vigorousMinutes: number;
  stepsPerDay: number;
  sedentaryHours: number;
  stressDays: number;
  recoveryQuality: number;
  restBreaks: number;
  energyAfterWork: number;
  workHours: number;
  screenHours: number;
  pressureLevel: number;
  sleepScore: number;
  activityScore: number;
  recoveryScore: number;
  loadScore: number;
  energyIndex: number;
  metMinutes: number;
  createdAt: string;
}

export interface FinancialAssessment {
  id: string;
  emergencyFundMonths: number;
  savingsRatePercent: number;
  debtToIncomePercent: number;
  monthlySurplusPercent: number;
  incomeStability: number;
  budgetTracking: number;
  insuranceCoverage: number;
  contingencyPlan: number;
  financialStress: number;
  investmentDiversification: number;
  longTermPlan: number;
  retirementPlanning: number;
  bufferScore: number;
  cashflowScore: number;
  protectionScore: number;
  progressScore: number;
  financialHealthIndex: number;
  createdAt: string;
}

export interface DecisionAssessment {
  id: string;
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
  createdAt: string;
}

export interface CriticalThinkingAssessment {
  id: string;
  correct: number;
  total: number;
  overallScore: number;
  assumptions: number;
  deductions: number;
  inferences: number;
  arguments: number;
  createdAt: string;
}

export interface DiscAssessment {
  id: string;
  d: number;
  i: number;
  s: number;
  c: number;
  dominant: "D" | "I" | "S" | "C";
  secondary: "D" | "I" | "S" | "C";
  balance: number;
  createdAt: string;
}

export interface SjtAssessment {
  id: string;
  overallScore: number;
  communicationScore: number;
  conflictScore: number;
  executionScore: number;
  collaborationScore: number;
  customerScore: number;
  delegationScore: number;
  createdAt: string;
}

export interface WellbeingAssessment {
  id: string;
  stressRaw: number;
  stressScore: number;
  satisfactionRaw: number;
  satisfactionScore: number;
  meaningRaw: number;
  meaningScore: number;
  positiveAffect: number;
  negativeAffect: number;
  emotionalBalance: number;
  wellbeingIndex: number;
  createdAt: string;
}

export interface InterpersonalAssessment {
  id: string;
  empathyPerspectiveTaking: number;
  empathyEmpathicConcern: number;
  empathyPersonalDistress: number;
  empathyFantasy: number;
  empathyBalance: number;
  conflictCompeting: number;
  conflictCollaborating: number;
  conflictCompromising: number;
  conflictAvoiding: number;
  conflictAccommodating: number;
  dominantStyle: string;
  secondaryStyle: string;
  styleBalance: number;
  createdAt: string;
}

export interface RiskAssessment {
  id: string;
  financialScore: number;
  healthScore: number;
  recreationalScore: number;
  socialScore: number;
  ethicalScore: number;
  overallScore: number;
  createdAt: string;
}

export interface ChronotypeAssessment {
  id: string;
  score: number;
  type: "morning" | "intermediate" | "evening";
  createdAt: string;
}

export interface BrainDominanceAssessment {
  id: string;
  leftScore: number;
  rightScore: number;
  type: "left" | "right" | "balanced";
  createdAt: string;
}

export interface LearningStyleAssessment {
  id: string;
  visualScore: number;
  auditoryScore: number;
  kinestheticScore: number;
  type: "visual" | "auditory" | "kinesthetic" | "mixed";
  createdAt: string;
}

export interface CharacterStrengthsAssessment {
  id: string;
  creativity: number;
  curiosity: number;
  judgment: number;
  loveOfLearning: number;
  perspective: number;
  bravery: number;
  perseverance: number;
  honesty: number;
  zest: number;
  love: number;
  kindness: number;
  socialIntelligence: number;
  teamwork: number;
  fairness: number;
  leadership: number;
  forgiveness: number;
  humility: number;
  prudence: number;
  selfRegulation: number;
  appreciationOfBeauty: number;
  gratitude: number;
  hope: number;
  humor: number;
  spirituality: number;
  createdAt: string;
}

export interface NBackAssessment {
  id: string;
  correct: number;
  total: number;
  accuracy: number;
  hitRate: number;
  falseAlarmRate: number;
  dPrime: number;
  avgResponseTime: number;
  score: number;
  createdAt: string;
}

export interface ProcessingSpeedAssessment {
  id: string;
  correct: number;
  total: number;
  accuracy: number;
  avgResponseTime: number;
  rtSd: number;
  speedScore: number;
  consistencyScore: number;
  score: number;
  createdAt: string;
}

export interface TaskSwitchingAssessment {
  id: string;
  correct: number;
  total: number;
  accuracy: number;
  avgResponseTime: number;
  switchTrials: number;
  repeatTrials: number;
  switchAccuracy: number;
  repeatAccuracy: number;
  switchCost: number;
  speedScore: number;
  efficiencyScore: number;
  score: number;
  createdAt: string;
}

export interface JungianCognitiveAssessment {
  id: string;
  ni: number;
  ne: number;
  si: number;
  se: number;
  ti: number;
  te: number;
  fi: number;
  fe: number;
  dominant: string;
  secondary: string;
  blindSpot: string;
  functionOrder: string;
  introvertedScore: number;
  extravertedScore: number;
  perceivingScore: number;
  judgingScore: number;
  createdAt: string;
}

export interface CognitiveLabAssessment {
  id: string;
  stroopAccuracy: number;
  stroopScore: number;
  sartCommission: number;
  sartOmission: number;
  sartScore: number;
  reasoningAccuracy: number;
  reasoningScore: number;
  overallScore: number;
  createdAt: string;
}

export interface CapabilityAssessment {
  id: string;
  heightCm: number;
  weightKg: number;
  age: number;
  sleepHours: number;
  exercisePerWeek: number;
  stepsPerDay: number;
  strength: number;
  endurance: number;
  flexibility: number;
  coordination: number;
  vocabulary: number;
  expression: number;
  comprehension: number;
  planning: number;
  focus: number;
  collaboration: number;
  adaptability: number;
  createdAt: string;
}

export interface MBTIAssessment {
  id: string;
  type: string;
  eScore: number;
  iScore: number;
  sScore: number;
  nScore: number;
  tScore: number;
  fScore: number;
  jScore: number;
  pScore: number;
  createdAt: string;
}

export interface QualityReport {
  valid: boolean;
  warnings: string[];
  lowVarianceDimensions: string[];
  attentionChecksFailed: number;
  contradictoryDimensions: string[];
}

export interface BigFiveLatestData {
  current: BigFiveAssessment;
  previous: BigFiveAssessment | null;
  percentiles: Record<string, number>;
  previousPercentiles: Record<string, number> | null;
  totalAssessments: number;
  norm: NormInfo;
  quality: QualityReport | null;
}

export interface MILatestData {
  current: MIAssessment;
  previous: MIAssessment | null;
  percentiles: Record<string, number>;
  previousPercentiles: Record<string, number> | null;
  totalAssessments: number;
  norm: NormInfo;
  quality: QualityReport | null;
}

export interface CognitiveLatestData {
  current: CognitiveAssessment;
  previous: CognitiveAssessment | null;
  totalAssessments: number;
  samplePercentile: number | null;
  sampleSize: number;
  iqRange: [number, number];
  retake: { allowed: boolean; retryAt: string | null; retryInDays: number };
  quality: QualityReport | null;
}

export interface ValuesLatestData {
  current: ValuesAssessment;
  previous: ValuesAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface EQLatestData {
  current: EQAssessment;
  previous: EQAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface CapabilityLatestData {
  current: CapabilityAssessment;
  previous: CapabilityAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface MBTILatestData {
  current: MBTIAssessment;
  previous: MBTIAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface ResilienceLatestData {
  current: ResilienceAssessment;
  previous: ResilienceAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface LifestyleLatestData {
  current: LifestyleAssessment;
  previous: LifestyleAssessment | null;
  totalAssessments: number;
}

export interface FinancialLatestData {
  current: FinancialAssessment;
  previous: FinancialAssessment | null;
  totalAssessments: number;
  quality: { valid: boolean; warnings: string[] } | null;
}

export interface DecisionLatestData {
  current: DecisionAssessment;
  previous: DecisionAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface SjtLatestData {
  current: SjtAssessment;
  previous: SjtAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface WellbeingLatestData {
  current: WellbeingAssessment;
  previous: WellbeingAssessment | null;
  quality: { valid: boolean; warnings: string[] } | null;
  totalAssessments: number;
}

export interface InterpersonalLatestData {
  current: InterpersonalAssessment;
  previous: InterpersonalAssessment | null;
  quality: { valid: boolean; warnings: string[] } | null;
  totalAssessments: number;
}

export interface RiskLatestData {
  current: RiskAssessment;
  previous: RiskAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface ChronotypeLatestData {
  current: ChronotypeAssessment;
  previous: ChronotypeAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface BrainDominanceLatestData {
  current: BrainDominanceAssessment;
  previous: BrainDominanceAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface LearningStyleLatestData {
  current: LearningStyleAssessment;
  previous: LearningStyleAssessment | null;
  totalAssessments: number;
  quality: QualityReport | null;
}

export interface CognitiveLabLatestData {
  current: CognitiveLabAssessment;
  previous: CognitiveLabAssessment | null;
  totalAssessments: number;
}

export interface HistoryData<T> {
  assessments: T[];
  count: number;
}

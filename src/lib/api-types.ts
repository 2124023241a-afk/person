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

export interface HistoryData<T> {
  assessments: T[];
  count: number;
}

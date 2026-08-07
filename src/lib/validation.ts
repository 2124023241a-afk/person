import type { ValidationReviewRecord, ValidationStatus } from "./db/validation.ts";
import type { RetestStats } from "./retest.ts";

export interface ValidationMeta {
  key: string;
  nameEn: string;
  nameZh: string;
  construct: string;
  reliability: number | null;
  sampleTarget: number;
  status: ValidationStatus;
  enterpriseReady?: boolean;
}

export const VALIDATION_CATALOG: ValidationMeta[] = [
  { key: "critical-thinking", nameEn: "Critical Thinking", nameZh: "批判性思维", construct: "Assumptions, deductions, inferences, arguments", reliability: null, sampleTarget: 50, status: "needs_data", enterpriseReady: true },
  { key: "disc", nameEn: "Work Style DISC", nameZh: "工作风格 DISC", construct: "Work behavior preferences", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "n-back", nameEn: "Working Memory N-Back", nameZh: "工作记忆 N-Back", construct: "Working memory updating", reliability: null, sampleTarget: 50, status: "needs_data", enterpriseReady: true },
  { key: "processing-speed", nameEn: "Processing Speed & Consistency", nameZh: "处理速度与一致性", construct: "Perceptual speed and response consistency", reliability: null, sampleTarget: 50, status: "needs_data", enterpriseReady: true },
  { key: "task-switching", nameEn: "Task Switching", nameZh: "任务切换", construct: "Cognitive flexibility and switch cost", reliability: null, sampleTarget: 50, status: "needs_data", enterpriseReady: true },
  { key: "jungian", nameEn: "Jungian Cognitive Functions", nameZh: "荣格认知功能", construct: "Eight Jungian cognitive functions", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "big-five", nameEn: "Big Five", nameZh: "大五人格", construct: "OCEAN personality", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "multiple-intelligence", nameEn: "Multiple Intelligences", nameZh: "多元智能", construct: "Gardner intelligences", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "cognitive", nameEn: "Cognitive Ability", nameZh: "认知能力", construct: "Reasoning, memory, speed", reliability: null, sampleTarget: 100, status: "needs_data", enterpriseReady: true },
  { key: "values", nameEn: "Values & Motivation", nameZh: "价值观与动机", construct: "Schwartz values", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "eq", nameEn: "EQ & Social", nameZh: "情商与社会能力", construct: "Emotional-social competence", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "capability", nameEn: "Capability Profile", nameZh: "能力画像", construct: "Physical, language, work", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "mbti", nameEn: "MBTI Preference", nameZh: "MBTI 偏好", construct: "Jungian preference pairs", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "resilience", nameEn: "Growth & Resilience", nameZh: "成长与韧性", construct: "Mindset, agility, resilience", reliability: null, sampleTarget: 100, status: "needs_data" },
  { key: "lifestyle", nameEn: "Energy & Lifestyle", nameZh: "精力与生活方式", construct: "Sleep, activity, recovery, load", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "financial", nameEn: "Financial Health", nameZh: "财务健康", construct: "Buffer, cashflow, protection", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "decision", nameEn: "Decision Calibration", nameZh: "决策校准", construct: "Accuracy and confidence", reliability: null, sampleTarget: 50, status: "needs_data", enterpriseReady: true },
  { key: "sjt", nameEn: "Workplace SJT", nameZh: "职场情境判断", construct: "Situational judgment", reliability: null, sampleTarget: 50, status: "needs_data", enterpriseReady: true },
  { key: "wellbeing", nameEn: "Stress & Wellbeing", nameZh: "压力与状态", construct: "Perceived stress and wellbeing", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "interpersonal", nameEn: "Interpersonal & Collaboration", nameZh: "人际与协作", construct: "Empathy and conflict style", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "risk", nameEn: "Multi-Domain Risk", nameZh: "多领域风险态度", construct: "Domain risk attitude", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "cognitive-lab", nameEn: "Cognitive Lab", nameZh: "认知实验室", construct: "Stroop, SART, reasoning", reliability: null, sampleTarget: 50, status: "needs_data", enterpriseReady: true },
  { key: "chronotype", nameEn: "Chronotype", nameZh: "睡眠节律", construct: "Morningness-eveningness", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "brain-dominance", nameEn: "Brain Dominance", nameZh: "大脑偏好", construct: "Left-right preference", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "learning-style", nameEn: "Learning Style", nameZh: "学习风格", construct: "Visual, auditory, kinesthetic", reliability: null, sampleTarget: 50, status: "needs_data" },
  { key: "character-strengths", nameEn: "Character Strengths", nameZh: "品格优势", construct: "24 VIA-inspired strengths", reliability: null, sampleTarget: 100, status: "needs_data" },
];

export interface ValidationItem extends ValidationMeta {
  sampleSize: number;
  review: ValidationReviewRecord | null;
  retest: RetestStats | null;
}

export function buildValidationItems(
  samples: Record<string, number>,
  reviews: ValidationReviewRecord[],
  retestStats: Record<string, RetestStats> = {}
): ValidationItem[] {
  const reviewByKey = new Map(reviews.map((r) => [r.assessmentKey, r]));
  return VALIDATION_CATALOG.map((meta) => {
    const review = reviewByKey.get(meta.key) ?? null;
    const stored = review && review.retestPairs != null
      ? { pairs: review.retestPairs, reliability: review.retestReliability ?? null }
      : null;
    const retest = stored ?? retestStats[meta.key] ?? null;
    return {
      ...meta,
      status: review?.status ?? meta.status,
      reliability: review?.reliability ?? meta.reliability,
      enterpriseReady: review?.enterpriseReady ?? meta.enterpriseReady ?? false,
      sampleSize: samples[meta.key] ?? 0,
      review,
      retest,
    };
  });
}

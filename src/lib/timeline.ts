export interface TimelineEvent {
  id: string;
  type: "assessment" | "goal" | "course" | "lesson" | "review" | "portfolio" | "share" | "coach-report";
  at: string;
  titleEn: string;
  titleZh: string;
  titleJa: string;
  score?: number;
}

export const TIMELINE_LABELS: Record<string, { en: string; zh: string; ja: string }> = {
  bigFive: { en: "Big Five Personality", zh: "大五人格", ja: "ビッグファイブ" },
  multipleIntelligence: { en: "Multiple Intelligences", zh: "多元智能", ja: "多元知能" },
  cognitive: { en: "Cognitive Ability", zh: "认知能力", ja: "認知能力" },
  values: { en: "Values & Motivation", zh: "价值观与动机", ja: "価値観と動機" },
  eq: { en: "EQ & Social", zh: "情商与社会", ja: "EQと社会性" },
  capability: { en: "Capability Profile", zh: "综合能力档案", ja: "総合能力プロフィール" },
  mbti: { en: "MBTI", zh: "MBTI 偏好", ja: "MBTI選好" },
  resilience: { en: "Growth & Resilience", zh: "成长与韧性", ja: "成長とレジリエンス" },
  lifestyle: { en: "Energy & Lifestyle", zh: "精力与生活方式", ja: "エネルギーと生活" },
  financial: { en: "Financial Health", zh: "财务健康", ja: "ファイナンシャルヘルス" },
  decision: { en: "Decision Calibration", zh: "决策校准", ja: "意思決定校正" },
  criticalThinking: { en: "Critical Thinking", zh: "批判性思维", ja: "批判的思考" },
  disc: { en: "Work Style DISC", zh: "工作风格 DISC", ja: "行動スタイル DISC" },
  sjt: { en: "Workplace SJT", zh: "工作情境判断", ja: "職場の状況判断" },
  wellbeing: { en: "Stress & Wellbeing", zh: "压力与状态", ja: "ストレスとウェルビーイング" },
  interpersonal: { en: "Interpersonal & Collaboration", zh: "人际与协作", ja: "対人と協働" },
  risk: { en: "Risk Attitude", zh: "风险态度", ja: "リスク態度" },
  cognitiveLab: { en: "Cognitive Lab", zh: "认知实验室", ja: "認知ラボ" },
  chronotype: { en: "Chronotype", zh: "昼夜节律类型", ja: "クロノタイプ" },
  brainDominance: { en: "Brain Dominance", zh: "左右脑优势", ja: "右脳・左脳" },
  learningStyle: { en: "Learning Style", zh: "感官学习风格", ja: "感覚学習スタイル" },
  characterStrengths: { en: "Character Strengths", zh: "品格优势", ja: "品格の強み" },
  nBack: { en: "Working Memory N-Back", zh: "工作记忆 N-Back", ja: "作業記憶 N-Back" },
  processingSpeed: { en: "Processing Speed", zh: "处理速度与一致性", ja: "処理速度と一貫性" },
  taskSwitching: { en: "Task Switching", zh: "任务切换", ja: "タスク切替" },
  jungian: { en: "Jungian Cognitive Functions", zh: "荣格认知功能", ja: "ユング認知機能" },
};

export function timelineLabel(key: string, lang: "zh" | "en" | "ja"): string {
  const item = TIMELINE_LABELS[key];
  if (!item) return key;
  return lang === "zh" ? item.zh : lang === "ja" ? item.ja : item.en;
}

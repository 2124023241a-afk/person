import { getRecommendations } from "./recommendations.ts";
import type { Recommendation } from "./recommendations.ts";

export interface BigFiveScores {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
}

export interface MIScores {
  linguistic: number;
  logicalMathematical: number;
  spatial: number;
  musical: number;
  bodilyKinesthetic: number;
  interpersonal: number;
  intrapersonal: number;
  naturalistic: number;
}

export interface CognitiveScores {
  overallScore: number;
  iqEstimate: number;
  logicScore: number;
  memorySpan: number;
  memoryBackwardSpan?: number;
  speedScore: number;
  verbalScore: number;
  numericalScore: number;
}

export interface ValuesScores {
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
}

export interface EQScores {
  selfAwareness: number;
  emotionRegulation: number;
  empathy: number;
  communication: number;
  conflictResolution: number;
  collaboration: number;
}

export interface CapabilityScores {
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
}

export interface IntegratedInput {
  bigFive: BigFiveScores | null;
  multipleIntelligence: MIScores | null;
  cognitive: CognitiveScores | null;
  values: ValuesScores | null;
  eq: EQScores | null;
  capability: CapabilityScores | null;
}

export interface BilingualText {
  en: string;
  zh: string;
}

export interface IntegratedTheme extends BilingualText {
  key: string;
  score: number;
  descriptionEn: string;
  descriptionZh: string;
}

export type AdviceAction = BilingualText;

export interface IntegratedAdvice extends BilingualText {
  id: string;
  priority: "high" | "medium" | "low";
  category: "strength" | "development" | "career" | "wellbeing";
  actions: AdviceAction[];
}

export interface IntegratedPillar {
  key: string;
  score: number;
  available: boolean;
}

export interface ResilienceSupplement {
  done: boolean;
  growthMindset: number;
  learningAgility: number;
  resilience: number;
  perseverance: number;
}

export interface IntegratedReport {
  completion: number;
  missing: string[];
  readiness: "complete" | "partial" | "empty";
  overallScore: number | null;
  persona: BilingualText;
  pillars: IntegratedPillar[];
  themes: IntegratedTheme[];
  strengths: Array<BilingualText & { score: number; dimension: string }>;
  development: Array<BilingualText & { score: number; dimension: string }>;
  advice: IntegratedAdvice[];
  resources: Recommendation[];
  resilience?: ResilienceSupplement | null;
}

const HIGH = 3.5;
const LOW = 2.5;

function pct(score5: number): number {
  return Math.round(score5 * 20);
}

function avg(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function theme(
  key: string,
  score: number,
  enTitle: string,
  zhTitle: string,
  enDesc: string,
  zhDesc: string
): IntegratedTheme {
  return {
    key,
    score: Math.max(0, Math.min(100, Math.round(score))),
    en: enTitle,
    zh: zhTitle,
    descriptionEn: enDesc,
    descriptionZh: zhDesc,
  };
}

const THEME_COPY: Record<string, { en: string; zh: string; descEn: string; descZh: string }> = {
  analyticalInnovation: {
    en: "Analytical Innovation",
    zh: "分析创新",
    descEn: "Strong pattern recognition and openness to new ideas. You connect abstract concepts and generate original approaches.",
    descZh: "模式识别与新想法接受度都很强，擅长连接抽象概念并产出原创思路。",
  },
  relationshipBuilder: {
    en: "Relationship Builder",
    zh: "关系协作",
    descEn: "High empathy and social intelligence. You read people well and create conditions for cooperation.",
    descZh: "共情力与人际理解力突出，能读懂他人并创造合作条件。",
  },
  focusedExecution: {
    en: "Focused Execution",
    zh: "高效执行",
    descEn: "Strong self-discipline combined with solid working memory. You follow through and keep multiple moving parts organized.",
    descZh: "自律性与工作记忆结合良好，能坚持跟进并让多项任务保持有序。",
  },
  socialInfluence: {
    en: "Social Influence",
    zh: "社交影响",
    descEn: "Energized by interaction with strong interpersonal instincts. You naturally draw people in and build networks.",
    descZh: "社交互动让你充满能量，同时具备人际直觉，能自然吸引他人并建立关系网。",
  },
  selfAwareness: {
    en: "Self-Awareness",
    zh: "自我觉察",
    descEn: "Deep inner reflection and stable emotional baseline. You understand your motives and regulate reactions well.",
    descZh: "内省深度与情绪基线稳定，能理解自己的动机并有效调节反应。",
  },
  creativeSpatial: {
    en: "Visual Creativity",
    zh: "视觉创造",
    descEn: "Openness paired with spatial thinking. You imagine, visualize, and design in ways others rarely do.",
    descZh: "开放性与空间思维结合，擅长想象、可视化和设计。",
  },
  cognitiveAgility: {
    en: "Cognitive Agility",
    zh: "认知敏捷",
    descEn: "Fast and accurate mental processing across reasoning and speed tasks.",
    descZh: "推理与速度任务都表现出快速而准确的心智处理能力。",
  },
  valueClarity: {
    en: "Value Clarity",
    zh: "价值清晰",
    descEn: "Clear personal priorities give direction to goals, work, and relationships.",
    descZh: "明确的个人优先级为目标、工作和关系提供方向。",
  },
  socialEmotional: {
    en: "Social-Emotional Strength",
    zh: "情绪社交优势",
    descEn: "Strong self-awareness, empathy, and collaboration make you effective in relationships and teams.",
    descZh: "自我觉察、同理心与合作能力突出，让你在关系和团队中更有效。",
  },
  everydayCapability: {
    en: "Balanced Everyday Capability",
    zh: "全面日常能力",
    descEn: "Solid physical, language, and work capabilities give you dependable everyday performance.",
    descZh: "身体、语言与工作能力均衡扎实，日常表现稳定可靠。",
  },
};

export function buildIntegratedReport(input: IntegratedInput): IntegratedReport {
  const { bigFive, multipleIntelligence: mi, cognitive, values, eq, capability } = input;
  const missing: string[] = [];
  if (!bigFive) missing.push("bigFive");
  if (!mi) missing.push("multipleIntelligence");
  if (!cognitive) missing.push("cognitive");
  if (!values) missing.push("values");
  if (!eq) missing.push("eq");
  if (!capability) missing.push("capability");
  const completion = 6 - missing.length;
  const readiness = completion === 6 ? "complete" : completion === 0 ? "empty" : "partial";

  const pillars: IntegratedPillar[] = [
    {
      key: "bigFive",
      score: bigFive ? Math.round(avg([pct(bigFive.openness), pct(bigFive.conscientiousness), pct(bigFive.extraversion), pct(bigFive.agreeableness), pct(bigFive.neuroticism)])) : 0,
      available: Boolean(bigFive),
    },
    {
      key: "multipleIntelligence",
      score: mi ? Math.round(avg([
        pct(mi.linguistic), pct(mi.logicalMathematical), pct(mi.spatial), pct(mi.musical),
        pct(mi.bodilyKinesthetic), pct(mi.interpersonal), pct(mi.intrapersonal), pct(mi.naturalistic),
      ])) : 0,
      available: Boolean(mi),
    },
    {
      key: "cognitive",
      score: cognitive ? Math.round(cognitive.overallScore || 0) : 0,
      available: Boolean(cognitive),
    },
    {
      key: "values",
      score: values
        ? Math.round(avg([
            pct(values.selfDirection), pct(values.stimulation), pct(values.hedonism), pct(values.achievement),
            pct(values.power), pct(values.security), pct(values.conformity), pct(values.tradition),
            pct(values.benevolence), pct(values.universalism),
          ]))
        : 0,
      available: Boolean(values),
    },
    {
      key: "eq",
      score: eq
        ? Math.round(avg([
            pct(eq.selfAwareness), pct(eq.emotionRegulation), pct(eq.empathy),
            pct(eq.communication), pct(eq.conflictResolution), pct(eq.collaboration),
          ]))
        : 0,
      available: Boolean(eq),
    },
    {
      key: "capability",
      score: capability
        ? Math.round(avg([
            pct(capability.strength), pct(capability.endurance), pct(capability.flexibility), pct(capability.coordination),
            pct(capability.vocabulary), pct(capability.expression), pct(capability.comprehension),
            pct(capability.planning), pct(capability.focus), pct(capability.collaboration), pct(capability.adaptability),
          ]))
        : 0,
      available: Boolean(capability),
    },
  ];

  const availablePillars = pillars.filter((p) => p.available);
  const overallScore = availablePillars.length > 0 ? Math.round(avg(availablePillars.map((p) => p.score))) : null;

  const themes: IntegratedTheme[] = [];
  if (bigFive && mi && bigFive.openness >= HIGH && mi.logicalMathematical >= HIGH) {
    themes.push(theme("analyticalInnovation", avg([pct(bigFive.openness), pct(mi.logicalMathematical)]), "Analytical Innovation", "分析创新", THEME_COPY.analyticalInnovation.descEn, THEME_COPY.analyticalInnovation.descZh));
  }
  if (bigFive && mi && bigFive.agreeableness >= HIGH && mi.interpersonal >= HIGH) {
    themes.push(theme("relationshipBuilder", avg([pct(bigFive.agreeableness), pct(mi.interpersonal)]), "Relationship Builder", "关系协作", THEME_COPY.relationshipBuilder.descEn, THEME_COPY.relationshipBuilder.descZh));
  }
  if (bigFive && (mi || cognitive) && bigFive.conscientiousness >= HIGH && (mi?.logicalMathematical || 0) >= HIGH) {
    themes.push(theme("focusedExecution", avg([pct(bigFive.conscientiousness), pct(mi?.logicalMathematical || 3)]), "Focused Execution", "高效执行", THEME_COPY.focusedExecution.descEn, THEME_COPY.focusedExecution.descZh));
  }
  if (bigFive && mi && bigFive.extraversion >= HIGH && mi.interpersonal >= HIGH) {
    themes.push(theme("socialInfluence", avg([pct(bigFive.extraversion), pct(mi.interpersonal)]), "Social Influence", "社交影响", THEME_COPY.socialInfluence.descEn, THEME_COPY.socialInfluence.descZh));
  }
  const stability = bigFive ? 6 - bigFive.neuroticism : 3;
  if (mi && (mi.intrapersonal >= HIGH || (bigFive && stability >= HIGH))) {
    themes.push(theme("selfAwareness", avg([pct(mi.intrapersonal || 3), pct(stability)]), "Self-Awareness", "自我觉察", THEME_COPY.selfAwareness.descEn, THEME_COPY.selfAwareness.descZh));
  }
  if (bigFive && mi && bigFive.openness >= HIGH && mi.spatial >= HIGH) {
    themes.push(theme("creativeSpatial", avg([pct(bigFive.openness), pct(mi.spatial)]), "Visual Creativity", "视觉创造", THEME_COPY.creativeSpatial.descEn, THEME_COPY.creativeSpatial.descZh));
  }
  if (cognitive && cognitive.logicScore >= 60 && cognitive.speedScore >= 60) {
    themes.push(theme("cognitiveAgility", avg([cognitive.logicScore, cognitive.speedScore]), "Cognitive Agility", "认知敏捷", THEME_COPY.cognitiveAgility.descEn, THEME_COPY.cognitiveAgility.descZh));
  }
  if (values) {
    const valueScores = [
      values.selfDirection, values.stimulation, values.hedonism, values.achievement, values.power,
      values.security, values.conformity, values.tradition, values.benevolence, values.universalism,
    ];
    const topValueScore = Math.max(...valueScores);
    if (topValueScore >= 4) {
      themes.push(theme("valueClarity", pct(topValueScore), "Value Clarity", "价值清晰", THEME_COPY.valueClarity.descEn, THEME_COPY.valueClarity.descZh));
    }
  }
  if (eq) {
    const eqAvg = avg([
      eq.selfAwareness, eq.emotionRegulation, eq.empathy,
      eq.communication, eq.conflictResolution, eq.collaboration,
    ]);
    if (eqAvg >= 3.5) {
      themes.push(theme("socialEmotional", pct(eqAvg), "Social-Emotional Strength", "情绪社交优势", THEME_COPY.socialEmotional.descEn, THEME_COPY.socialEmotional.descZh));
    }
  }
  if (capability) {
    const capAvg = avg([
      capability.strength, capability.endurance, capability.flexibility, capability.coordination,
      capability.vocabulary, capability.expression, capability.comprehension,
      capability.planning, capability.focus, capability.collaboration, capability.adaptability,
    ]);
    if (capAvg >= 3.5) {
      themes.push(theme("everydayCapability", pct(capAvg), "Balanced Everyday Capability", "全面日常能力", THEME_COPY.everydayCapability.descEn, THEME_COPY.everydayCapability.descZh));
    }
  }
  themes.sort((a, b) => b.score - a.score);

  const strengths: Array<BilingualText & { score: number; dimension: string }> = [];
  const development: Array<BilingualText & { score: number; dimension: string }> = [];
  if (bigFive) {
    const dims: Array<{ key: keyof BigFiveScores; en: string; zh: string }> = [
      { key: "openness", en: "Openness", zh: "经验开放性" },
      { key: "conscientiousness", en: "Conscientiousness", zh: "尽责性" },
      { key: "extraversion", en: "Extraversion", zh: "外向性" },
      { key: "agreeableness", en: "Agreeableness", zh: "宜人性" },
      { key: "neuroticism", en: "Emotional Stability", zh: "情绪稳定性" },
    ];
    for (const d of dims) {
      const raw = bigFive[d.key];
      const score = d.key === "neuroticism" ? 6 - raw : raw;
      if (score >= HIGH) strengths.push({ dimension: d.key, score: pct(score), en: d.en, zh: d.zh });
      if (score <= LOW) development.push({ dimension: d.key, score: pct(score), en: d.en, zh: d.zh });
    }
  }
  if (mi) {
    const dims: Array<{ key: keyof MIScores; en: string; zh: string }> = [
      { key: "linguistic", en: "Linguistic", zh: "语言智能" },
      { key: "logicalMathematical", en: "Logic & Math", zh: "逻辑数学智能" },
      { key: "spatial", en: "Spatial", zh: "空间智能" },
      { key: "musical", en: "Musical", zh: "音乐智能" },
      { key: "bodilyKinesthetic", en: "Bodily", zh: "身体运动智能" },
      { key: "interpersonal", en: "Interpersonal", zh: "人际智能" },
      { key: "intrapersonal", en: "Intrapersonal", zh: "内省智能" },
      { key: "naturalistic", en: "Naturalistic", zh: "自然观察智能" },
    ];
    for (const d of dims) {
      const score = mi[d.key];
      if (score >= HIGH) strengths.push({ dimension: d.key, score: pct(score), en: d.en, zh: d.zh });
      if (score <= LOW) development.push({ dimension: d.key, score: pct(score), en: d.en, zh: d.zh });
    }
  }
  if (cognitive) {
    if (cognitive.logicScore >= 70) strengths.push({ dimension: "logicScore", score: cognitive.logicScore, en: "Logical Reasoning", zh: "逻辑推理" });
    if (cognitive.logicScore < 40) development.push({ dimension: "logicScore", score: cognitive.logicScore, en: "Logical Reasoning", zh: "逻辑推理" });
    const memoryScore = cognitive.memoryBackwardSpan
      ? Math.round(((cognitive.memorySpan / 9) * 0.6 + (cognitive.memoryBackwardSpan / 8) * 0.4) * 100)
      : cognitive.memorySpan * 10;
    if (cognitive.memorySpan >= 7 || (cognitive.memoryBackwardSpan || 0) >= 6) strengths.push({ dimension: "memorySpan", score: memoryScore, en: "Working Memory", zh: "工作记忆" });
    if (cognitive.memorySpan < 5 && (cognitive.memoryBackwardSpan || 9) < 5) development.push({ dimension: "memorySpan", score: memoryScore, en: "Working Memory", zh: "工作记忆" });
    if (cognitive.speedScore >= 70) strengths.push({ dimension: "speedScore", score: cognitive.speedScore, en: "Processing Speed", zh: "加工速度" });
    if (cognitive.speedScore < 40) development.push({ dimension: "speedScore", score: cognitive.speedScore, en: "Processing Speed", zh: "加工速度" });
    if (cognitive.verbalScore >= 70) strengths.push({ dimension: "verbalScore", score: cognitive.verbalScore, en: "Verbal Reasoning", zh: "语言推理" });
    if (cognitive.verbalScore < 40) development.push({ dimension: "verbalScore", score: cognitive.verbalScore, en: "Verbal Reasoning", zh: "语言推理" });
    if (cognitive.numericalScore >= 70) strengths.push({ dimension: "numericalScore", score: cognitive.numericalScore, en: "Numerical Reasoning", zh: "数理推理" });
    if (cognitive.numericalScore < 40) development.push({ dimension: "numericalScore", score: cognitive.numericalScore, en: "Numerical Reasoning", zh: "数理推理" });
  }
  if (values) {
    const valueDims: Array<{ key: keyof ValuesScores; en: string; zh: string }> = [
      { key: "selfDirection", en: "Self-Direction", zh: "自我导向" },
      { key: "stimulation", en: "Stimulation", zh: "刺激" },
      { key: "hedonism", en: "Hedonism", zh: "享乐" },
      { key: "achievement", en: "Achievement", zh: "成就" },
      { key: "power", en: "Power", zh: "权力" },
      { key: "security", en: "Security", zh: "安全" },
      { key: "conformity", en: "Conformity", zh: "遵从" },
      { key: "tradition", en: "Tradition", zh: "传统" },
      { key: "benevolence", en: "Benevolence", zh: "仁爱" },
      { key: "universalism", en: "Universalism", zh: "普世关怀" },
    ];
    const topValues = valueDims
      .map((d) => ({ ...d, score: values[d.key] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    for (const v of topValues) {
      strengths.push({ dimension: v.key, score: pct(v.score), en: v.en, zh: v.zh });
    }
  }
  if (eq) {
    const dims: Array<{ key: keyof EQScores; en: string; zh: string }> = [
      { key: "selfAwareness", en: "Self-Awareness", zh: "自我觉察" },
      { key: "emotionRegulation", en: "Emotion Regulation", zh: "情绪调节" },
      { key: "empathy", en: "Empathy", zh: "同理心" },
      { key: "communication", en: "Communication", zh: "沟通表达" },
      { key: "conflictResolution", en: "Conflict Resolution", zh: "冲突处理" },
      { key: "collaboration", en: "Collaboration", zh: "合作影响" },
    ];
    const topEq = dims
      .map((d) => ({ ...d, score: eq[d.key] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    for (const v of topEq) {
      strengths.push({ dimension: v.key, score: pct(v.score), en: v.en, zh: v.zh });
    }
  }
  if (capability) {
    const dims: Array<{ key: keyof CapabilityScores; en: string; zh: string }> = [
      { key: "strength", en: "Strength", zh: "力量" },
      { key: "endurance", en: "Endurance", zh: "耐力" },
      { key: "flexibility", en: "Flexibility", zh: "柔韧" },
      { key: "coordination", en: "Coordination", zh: "协调" },
      { key: "vocabulary", en: "Vocabulary", zh: "词汇" },
      { key: "expression", en: "Expression", zh: "表达" },
      { key: "comprehension", en: "Comprehension", zh: "理解" },
      { key: "planning", en: "Planning", zh: "计划" },
      { key: "focus", en: "Focus", zh: "专注" },
      { key: "collaboration", en: "Collaboration", zh: "协作" },
      { key: "adaptability", en: "Adaptability", zh: "适应" },
    ];
    const topCap = dims
      .map((d) => ({ ...d, score: capability[d.key] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    for (const v of topCap) {
      strengths.push({ dimension: v.key, score: pct(v.score), en: v.en, zh: v.zh });
    }
  }
  strengths.sort((a, b) => b.score - a.score);
  development.sort((a, b) => a.score - b.score);

  const persona = personaFor(themes);
  const advice = buildAdvice(input, themes, development);
  const resources = getRecommendations(mergedScores(input), 8);

  return {
    completion,
    missing,
    readiness,
    overallScore,
    persona,
    pillars,
    themes,
    strengths: strengths.slice(0, 5),
    development: development.slice(0, 5),
    advice,
    resources,
  };
}

function mergedScores(input: IntegratedInput): Record<string, number> {
  const scores: Record<string, number> = {};
  const { bigFive, multipleIntelligence: mi, cognitive, values, eq, capability } = input;
  if (bigFive) Object.assign(scores, bigFive);
  if (mi) Object.assign(scores, mi);
  if (values) Object.assign(scores, values);
  if (eq) Object.assign(scores, eq);
  if (capability) Object.assign(scores, capability);
  if (cognitive) {
    scores.overallScore = cognitive.overallScore;
    scores.logicScore = cognitive.logicScore;
    scores.memorySpan = cognitive.memorySpan;
    scores.speedScore = cognitive.speedScore;
  }
  return scores;
}

function personaFor(themes: IntegratedTheme[]): BilingualText {
  if (themes.length === 0) {
    return {
      en: "Balanced Explorer",
      zh: "均衡探索者",
    };
  }
  const top = themes[0];
  const map: Record<string, BilingualText> = {
    analyticalInnovation: { en: "Analytical Innovator", zh: "分析创新者" },
    relationshipBuilder: { en: "Relationship Builder", zh: "关系连接者" },
    focusedExecution: { en: "Focused Executor", zh: "高效执行者" },
    socialInfluence: { en: "Social Influencer", zh: "社交影响力者" },
    selfAwareness: { en: "Self-Aware Navigator", zh: "自我觉察者" },
    creativeSpatial: { en: "Visual Creator", zh: "视觉创造者" },
    cognitiveAgility: { en: "Cognitive Performer", zh: "认知表现者" },
    valueClarity: { en: "Value-Driven Planner", zh: "价值驱动者" },
    socialEmotional: { en: "Relational Navigator", zh: "关系导航者" },
    everydayCapability: { en: "Everyday Achiever", zh: "日常能力者" },
  };
  return map[top.key] || { en: "Balanced Explorer", zh: "均衡探索者" };
}

function buildAdvice(
  input: IntegratedInput,
  themes: IntegratedTheme[],
  development: Array<BilingualText & { score: number; dimension: string }>
): IntegratedAdvice[] {
  const advice: IntegratedAdvice[] = [];
  const { bigFive, multipleIntelligence: mi, cognitive, values, eq, capability } = input;

  if (themes.length > 0) {
    const top = themes[0];
    advice.push({
      id: "leverage-strength",
      priority: "high",
      category: "strength",
      en: `Lead with ${top.en.toLowerCase()}`,
      zh: `优先发挥「${top.zh}」优势`,
      actions: [
        { en: "Choose projects where this strength is central for the next 30 days.", zh: "未来 30 天优先选择以这项优势为核心的任务。" },
        { en: "Track one concrete outcome each week to see where it pays off.", zh: "每周记录一个具体成果，观察它在哪些场景最有效。" },
      ],
    });
  }

  for (const d of development.slice(0, 3)) {
    advice.push({
      id: "develop-" + d.dimension,
      priority: d.score < 40 ? "high" : "medium",
      category: "development",
      en: `Build ${d.en.toLowerCase()}`,
      zh: `提升「${d.zh}」`,
      actions: developmentActions(d.dimension),
    });
  }

  if (bigFive && (6 - bigFive.neuroticism) <= LOW) {
    advice.push({
      id: "wellbeing-stability",
      priority: "medium",
      category: "wellbeing",
      en: "Strengthen emotional stability",
      zh: "增强情绪稳定性",
      actions: [
        { en: "Add a 10-minute wind-down routine before bed to lower stress load.", zh: "睡前加入 10 分钟放松流程，降低压力负荷。" },
        { en: "Name emotions during stressful moments, then pick one recovery action.", zh: "在压力时刻先命名情绪，再选择一个恢复动作。" },
      ],
    });
  }

  if (bigFive && mi && cognitive && values && eq && capability) {
    const merged = mergedScores(input);
    const careers = getRecommendations(merged, 20).filter((r) => r.type === "career").slice(0, 2);
    if (careers.length > 0) {
      advice.push({
        id: "career-direction",
        priority: "medium",
        category: "career",
        en: "Explore career directions that fit your profile",
        zh: "探索与你画像匹配的职业方向",
        actions: careers.map((c) => ({
          en: `Research "${c.title}" - ${c.description}`,
          zh: `了解「${c.title}」：${c.description}`,
        })),
      });
    }
    advice.push({
      id: "values-alignment",
      priority: "high",
      category: "career",
      en: "Align work and goals with your core values",
      zh: "让工作与目标对齐你的核心价值",
      actions: [
        { en: "List your top three values and review them before big decisions.", zh: "列出你的三大核心价值，做重大决定前回顾它们。" },
        { en: "Identify one current task that conflicts with a top value and adjust it.", zh: "找出一个与核心价值冲突的当前任务并调整它。" },
      ],
    });
  }

  if (cognitive && (cognitive.memorySpan < 5 || cognitive.speedScore < 50)) {
    advice.push({
      id: "cognitive-training",
      priority: "medium",
      category: "development",
      en: "Add short cognitive training sessions",
      zh: "加入短期认知训练",
      actions: [
        { en: "Train working memory 10-15 minutes, 3 times per week.", zh: "每周 3 次、每次 10-15 分钟训练工作记忆。" },
        { en: "Use timed drills to gradually improve processing speed.", zh: "用限时练习逐步提升加工速度。" },
      ],
    });
  }

  if (mi && mi.intrapersonal <= LOW) {
    advice.push({
      id: "self-reflection",
      priority: "low",
      category: "wellbeing",
      en: "Start a light self-reflection habit",
      zh: "建立轻量自我反思习惯",
      actions: [
        { en: "Write 5 minutes in the evening about one decision and how you felt.", zh: "晚上花 5 分钟写下今天一个决定以及当时的感受。" },
        { en: "Review the week every Sunday and note one adjustment.", zh: "每周日回顾一周，记下一个调整点。" },
      ],
    });
  }

  if (eq && (eq.emotionRegulation <= LOW || eq.conflictResolution <= LOW)) {
    advice.push({
      id: "eq-practice",
      priority: "medium",
      category: "development",
      en: "Practice emotional and social skills daily",
      zh: "每天练习情绪与社交技能",
      actions: [
        { en: "Use a 60-second pause before responding to strong emotions.", zh: "回应强烈情绪前先暂停 60 秒。" },
        { en: "Have one honest conversation you have been avoiding.", zh: "主动进行一场你一直在回避的坦诚对话。" },
      ],
    });
  }

  if (capability && (capability.planning <= LOW || capability.focus <= LOW || capability.adaptability <= LOW)) {
    advice.push({
      id: "capability-habit",
      priority: "medium",
      category: "development",
      en: "Build one everyday capability habit",
      zh: "建立一项日常能力习惯",
      actions: [
        { en: "Pick the lowest capability and set one weekly micro-goal.", zh: "选择最低的一项能力，设定一个每周微目标。" },
        { en: "Track it for 14 days before changing anything else.", zh: "在改变其他事情前先坚持记录 14 天。" },
      ],
    });
  }

  return advice;
}

function developmentActions(dimension: string): AdviceAction[] {
  const map: Record<string, AdviceAction[]> = {
    conscientiousness: [
      { en: "Block 90 minutes of deep work each morning and protect it.", zh: "每天上午保留 90 分钟深度工作并保护它不被打扰。" },
      { en: "Write a short next-action list every evening.", zh: "每晚写下简短的下一步行动清单。" },
    ],
    extraversion: [
      { en: "Initiate one conversation with someone new each week.", zh: "每周主动与一位新认识的人展开一次对话。" },
      { en: "Practice a 2-minute self-introduction before low-stakes meetings.", zh: "在低风险场合前练习 2 分钟自我介绍。" },
    ],
    agreeableness: [
      { en: "Practice active listening without planning your reply.", zh: "练习积极倾听，不要在对方说话时急着组织回应。" },
      { en: "Ask one clarifying question before forming a judgment.", zh: "下判断前先提出一个澄清性问题。" },
    ],
    neuroticism: [
      { en: "Use a 4-7-8 breathing pattern when tension rises.", zh: "紧张升高时使用 4-7-8 呼吸法。" },
      { en: "Separate facts from interpretations in stressful situations.", zh: "压力情境下把事实与自己的解读分开。" },
    ],
    openness: [
      { en: "Try one unfamiliar idea or experience per week.", zh: "每周尝试一个陌生想法或体验。" },
      { en: "Read or watch one topic outside your usual interests.", zh: "阅读或观看一个超出常规兴趣范围的主题。" },
    ],
    memorySpan: [
      { en: "Practice digit or word recall for 10 minutes daily.", zh: "每天用 10 分钟练习数字或词语回忆。" },
      { en: "Chunk information into groups of three when memorizing.", zh: "记忆时把信息分成三个一组。" },
    ],
    logicScore: [
      { en: "Solve 2-3 reasoning puzzles every other day.", zh: "隔天完成 2-3 道推理题。" },
      { en: "Explain a complex problem in writing to make your logic visible.", zh: "把一个复杂问题写成解释，让逻辑显性化。" },
    ],
    speedScore: [
      { en: "Do one timed symbol or typing drill each day.", zh: "每天做一次限时符号或打字练习。" },
      { en: "Reduce multitasking to improve response consistency.", zh: "减少多任务并行，提升反应一致性。" },
    ],
  };
  return map[dimension] || [
    { en: "Set a small weekly goal for this area and review it.", zh: "为这个领域设定每周小目标并回顾。" },
  ];
}

export interface GrowthPlanWeek {
  week: number;
  titleEn: string;
  titleZh: string;
  focusEn: string;
  focusZh: string;
  actionsEn: string[];
  actionsZh: string[];
}

export function buildGrowthPlan(report: IntegratedReport): GrowthPlanWeek[] {
  const strength = report.themes[0];
  const development = report.development[0];
  const leverage = report.advice.find((a) => a.id === "leverage-strength");
  const alignment = report.advice.find((a) => a.id === "values-alignment");
  const wellbeing = report.advice.find((a) => a.category === "wellbeing");
  const career = report.advice.find((a) => a.id === "career-direction");

  return [
    {
      week: 1,
      titleEn: "Own your strength",
      titleZh: "放大核心优势",
      focusEn: strength ? `Focus on ${strength.en.toLowerCase()}` : "Start with your clearest strength",
      focusZh: strength ? `围绕「${strength.zh}」行动` : "从最明显的优势开始",
      actionsEn: leverage ? leverage.actions.map((a) => a.en) : ["Pick one strength-focused task and complete it this week."],
      actionsZh: leverage ? leverage.actions.map((a) => a.zh) : ["选择一项以优势为核心的任务，本周完成它。"],
    },
    {
      week: 2,
      titleEn: "Close one gap",
      titleZh: "补一个短板",
      focusEn: development ? `Build ${development.en.toLowerCase()}` : "Choose one area to strengthen",
      focusZh: development ? `提升「${development.zh}」` : "选择一个要提升的领域",
      actionsEn: development ? developmentActions(development.dimension).map((a) => a.en) : ["Choose one small habit for the area you want to improve."],
      actionsZh: development ? developmentActions(development.dimension).map((a) => a.zh) : ["为想改进的领域选择一个微习惯。"],
    },
    {
      week: 3,
      titleEn: "Align with your values",
      titleZh: "对齐核心价值",
      focusEn: alignment ? "Connect work and goals to your top values" : "Check your week against what matters most",
      focusZh: alignment ? "把工作与目标连接到你的核心价值" : "对照最重要的事检查你的一周",
      actionsEn: alignment
        ? alignment.actions.map((a) => a.en)
        : wellbeing
          ? wellbeing.actions.map((a) => a.en)
          : ["Review your top three values and adjust one plan."],
      actionsZh: alignment
        ? alignment.actions.map((a) => a.zh)
        : wellbeing
          ? wellbeing.actions.map((a) => a.zh)
          : ["回顾你的三大核心价值，并调整一个计划。"],
    },
    {
      week: 4,
      titleEn: "Review and aim higher",
      titleZh: "复盘与瞄准",
      focusEn: career ? "Connect strengths to a next direction" : "Review progress and plan the next 30 days",
      focusZh: career ? "把优势连接到下一个方向" : "复盘进展并规划下一个 30 天",
      actionsEn: [
        "Write a one-page review: what worked, what did not, what to keep.",
        "Choose one next direction and define a single measurable goal.",
      ],
      actionsZh: [
        "写一页复盘：什么有效、什么无效、哪些保留。",
        "选定一个下一步方向，并定义一个可衡量的目标。",
      ],
    },
  ];
}

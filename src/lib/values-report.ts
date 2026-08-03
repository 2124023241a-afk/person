import { valueDimensions } from "./questions/values.ts";

export interface ValueInsight {
  key: string;
  score: number;
  titleEn: string;
  titleZh: string;
  descriptionEn: string;
  descriptionZh: string;
  actionsEn: string[];
  actionsZh: string[];
}

const VALUE_INSIGHTS: Record<
  string,
  Omit<ValueInsight, "key" | "score">
> = {
  selfDirection: {
    titleEn: "Self-Direction",
    titleZh: "自我导向",
    descriptionEn: "Independent thinking and self-guided exploration drive your choices.",
    descriptionZh: "独立思考和自主探索是你做选择的重要动力。",
    actionsEn: [
      "Give yourself regular space for self-directed learning.",
      "When stuck, form your own view before seeking consensus.",
    ],
    actionsZh: [
      "定期给自己留出自主探索和学习的时间。",
      "遇到卡点时，先形成自己的判断再寻求共识。",
    ],
  },
  stimulation: {
    titleEn: "Stimulation",
    titleZh: "刺激",
    descriptionEn: "Novelty and variety recharge you and keep you engaged.",
    descriptionZh: "新鲜感和变化能让你恢复能量并保持投入。",
    actionsEn: [
      "Schedule small experiments or new experiences each week.",
      "Rotate routines before monotony sets in.",
    ],
    actionsZh: [
      "每周安排一个小实验或新体验。",
      "在厌倦形成之前主动轮换日常安排。",
    ],
  },
  hedonism: {
    titleEn: "Hedonism",
    titleZh: "享乐",
    descriptionEn: "Enjoyment and quality-of-life experiences are high priorities.",
    descriptionZh: "享受生活与愉悦体验在你心中优先级很高。",
    actionsEn: [
      "Plan guilt-free leisure time as part of your week.",
      "Notice small pleasures and let yourself savor them.",
    ],
    actionsZh: [
      "把无负担的休闲时间正式排进每周计划。",
      "留意身边的小确幸，并允许自己慢慢品味。",
    ],
  },
  achievement: {
    titleEn: "Achievement",
    titleZh: "成就",
    descriptionEn: "Challenging goals and visible competence motivate you.",
    descriptionZh: "有挑战的目标和可见的能力成就是你前进的动力。",
    actionsEn: [
      "Set one measurable stretch goal with a clear deadline.",
      "Track progress publicly so effort stays visible.",
    ],
    actionsZh: [
      "设定一个带明确截止日期的可量化挑战目标。",
      "公开记录进展，让努力保持可见。",
    ],
  },
  power: {
    titleEn: "Power",
    titleZh: "权力",
    descriptionEn: "Influence, leadership, and respect shape what feels meaningful.",
    descriptionZh: "影响力、领导力和被尊重是你判断意义的重要标准。",
    actionsEn: [
      "Look for opportunities to lead a small initiative.",
      "Use influence to raise others rather than only yourself.",
    ],
    actionsZh: [
      "主动寻找带领小型项目的机会。",
      "用影响力带动他人，而不只是成就自己。",
    ],
  },
  security: {
    titleEn: "Security",
    titleZh: "安全",
    descriptionEn: "Stability and predictability help you make confident decisions.",
    descriptionZh: "稳定和可预测能让你更从容地做决定。",
    actionsEn: [
      "Build a small buffer for finances, health, and time.",
      "Write clear decision criteria before big changes.",
    ],
    actionsZh: [
      "为财务、健康和日程预留缓冲空间。",
      "重大变化前先写下清晰的决策标准。",
    ],
  },
  conformity: {
    titleEn: "Conformity",
    titleZh: "遵从",
    descriptionEn: "Rules and accepted norms give you structure and reliability.",
    descriptionZh: "规则与公认规范能给你秩序感和可靠感。",
    actionsEn: [
      "Define which rules you follow by conviction, not habit.",
      "Communicate boundaries without breaking shared norms.",
    ],
    actionsZh: [
      "区分哪些规则是你认同的，哪些只是习惯。",
      "在不破坏共同规范的前提下表达边界。",
    ],
  },
  tradition: {
    titleEn: "Tradition",
    titleZh: "传统",
    descriptionEn: "Continuity, rituals, and heritage give you belonging.",
    descriptionZh: "连续性、仪式与传承能给你归属感。",
    actionsEn: [
      "Keep or recreate one meaningful family ritual.",
      "Pass on a tradition you value to someone younger.",
    ],
    actionsZh: [
      "保留或重建一个对你有意义的家庭仪式。",
      "把你在意的传统传递给更年轻的人。",
    ],
  },
  benevolence: {
    titleEn: "Benevolence",
    titleZh: "仁爱",
    descriptionEn: "Caring for people close to you is a core source of meaning.",
    descriptionZh: "关心身边的人是你获得意义感的核心来源。",
    actionsEn: [
      "Protect time for the people who matter most.",
      "Offer help without waiting to be asked.",
    ],
    actionsZh: [
      "为最重要的人保留固定时间。",
      "不等对方开口，主动提供帮助。",
    ],
  },
  universalism: {
    titleEn: "Universalism",
    titleZh: "普世关怀",
    descriptionEn: "Fairness, equality, and the wider world matter deeply to you.",
    descriptionZh: "公平、平等与更广阔的世界对你很重要。",
    actionsEn: [
      "Support one cause with time or skills, not just money.",
      "Make one sustainable choice part of your routine.",
    ],
    actionsZh: [
      "用时间或技能支持一个你认同的议题。",
      "把一项可持续选择变成日常习惯。",
    ],
  },
};

export function getValuesInsights(scores: Record<string, number>, limit = 3): ValueInsight[] {
  return valueDimensions
    .map((d) => ({
      key: d.key,
      score: Math.round((scores[d.key] || 3) * 20),
      ...VALUE_INSIGHTS[d.key],
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getValuesBalance(scores: Record<string, number>, limit = 2): ValueInsight[] {
  return valueDimensions
    .map((d) => ({
      key: d.key,
      score: Math.round((scores[d.key] || 3) * 20),
      ...VALUE_INSIGHTS[d.key],
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}

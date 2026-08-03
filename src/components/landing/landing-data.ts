import { RadarDatum } from "@/components/sample-radar";
import type { Lang } from "@/lib/i18n";

export const sampleRadarData: RadarDatum[] = [
  { labelZh: "经验开放性", labelEn: "Openness", value: 72 },
  { labelZh: "尽责性", labelEn: "Conscientiousness", value: 64 },
  { labelZh: "外向性", labelEn: "Extraversion", value: 48 },
  { labelZh: "宜人性", labelEn: "Agreeableness", value: 80 },
  { labelZh: "情绪稳定性", labelEn: "Emotional Stability", value: 38 },
];

export interface AssessmentCard {
  key: string;
  tag: string;
  color: string;
  border: string;
  bg: string;
  title: string;
  desc: string;
  time: string;
  href: string;
}

export const assessmentsZh: AssessmentCard[] = [
  {
    key: "big-five",
    tag: "人格",
    color: "text-indigo-400",
    border: "border-indigo-500/20",
    bg: "bg-indigo-500/10",
    title: "Big Five 大五人格",
    desc: "52 道题（含注意力校验），基于 IPIP 学术框架与 OCEAN 模型，测量经验开放性、尽责性、外向性、宜人性与情绪稳定性。",
    time: "约 10-12 分钟",
    href: "/assessment/big-five",
  },
  {
    key: "mi",
    tag: "智能",
    color: "text-emerald-400",
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/10",
    title: "多元智能",
    desc: "基于 Gardner 多元智能理论，40 道自评题覆盖语言、逻辑数学、空间、音乐、身体运动、人际、内省与自然观察 8 个维度。",
    time: "约 8 分钟",
    href: "/assessment/multiple-intelligence",
  },
  {
    key: "cognitive",
    tag: "认知",
    color: "text-amber-400",
    border: "border-amber-500/20",
    bg: "bg-amber-500/10",
    title: "认知能力",
    desc: "客观题：矩阵推理、数字记忆广度与符号加工速度三项子测验，给出能力估计与分项对比，适合长期追踪。",
    time: "约 15-20 分钟",
    href: "/assessment/cognitive",
  },
  {
    key: "values",
    tag: "价值",
    color: "text-pink-400",
    border: "border-pink-500/20",
    bg: "bg-pink-500/10",
    title: "价值观测评",
    desc: "基于施瓦茨基本价值观理论，识别驱动你决策与行动的 10 类价值取向，看清自己真正看重什么。",
    time: "约 6 分钟",
    href: "/assessment/values",
  },
  {
    key: "eq",
    tag: "情商",
    color: "text-cyan-400",
    border: "border-cyan-500/20",
    bg: "bg-cyan-500/10",
    title: "情绪与社交能力",
    desc: "衡量自我觉察、情绪调节、同理心、沟通、冲突处理与合作影响 6 项现实关键能力。",
    time: "约 6 分钟",
    href: "/assessment/eq",
  },
  {
    key: "capability",
    tag: "能力",
    color: "text-rose-400",
    border: "border-rose-500/20",
    bg: "bg-rose-500/10",
    title: "综合能力档案",
    desc: "把身体与运动、语言与沟通、工作与执行能力放在同一份档案里量化，含可选身体基线。",
    time: "约 8 分钟",
    href: "/assessment/capability",
  },
];

export const assessmentsEn: AssessmentCard[] = [
  {
    key: "big-five",
    tag: "Personality",
    color: "text-indigo-400",
    border: "border-indigo-500/20",
    bg: "bg-indigo-500/10",
    title: "Big Five Personality",
    desc: "52 items (with attention checks) based on the IPIP framework and the OCEAN model, measuring openness, conscientiousness, extraversion, agreeableness, and emotional stability.",
    time: "10-12 min",
    href: "/assessment/big-five",
  },
  {
    key: "mi",
    tag: "Intelligence",
    color: "text-emerald-400",
    border: "border-emerald-500/20",
    bg: "bg-emerald-500/10",
    title: "Multiple Intelligences",
    desc: "Based on Gardner's theory, 40 self-report items across 8 intelligence dimensions: linguistic, logical-mathematical, spatial, musical, bodily, interpersonal, intrapersonal, and naturalistic.",
    time: "8 min",
    href: "/assessment/multiple-intelligence",
  },
  {
    key: "cognitive",
    tag: "Cognition",
    color: "text-amber-400",
    border: "border-amber-500/20",
    bg: "bg-amber-500/10",
    title: "Cognitive Ability",
    desc: "Objective subtests: matrix reasoning, digit-span working memory, and symbol coding speed, with an honest ability estimate for long-term tracking.",
    time: "15-20 min",
    href: "/assessment/cognitive",
  },
  {
    key: "values",
    tag: "Values",
    color: "text-pink-400",
    border: "border-pink-500/20",
    bg: "bg-pink-500/10",
    title: "Values & Motivation",
    desc: "Based on Schwartz's theory, identify the 10 value types that drive your decisions and see what truly matters to you.",
    time: "6 min",
    href: "/assessment/values",
  },
  {
    key: "eq",
    tag: "EQ",
    color: "text-cyan-400",
    border: "border-cyan-500/20",
    bg: "bg-cyan-500/10",
    title: "Emotional & Social Competence",
    desc: "Measure self-awareness, emotion regulation, empathy, communication, conflict resolution, and collaboration.",
    time: "6 min",
    href: "/assessment/eq",
  },
  {
    key: "capability",
    tag: "Capability",
    color: "text-rose-400",
    border: "border-rose-500/20",
    bg: "bg-rose-500/10",
    title: "Capability Profile",
    desc: "Quantify body & athletic, language & communication, and work & execution capabilities, with an optional body baseline.",
    time: "8 min",
    href: "/assessment/capability",
  },
];

export const trustPointsZh = [
  { title: "基于学术框架", desc: "大五（IPIP/OCEAN）、多元智能（Gardner）、认知测验（Raven / WAIS 范式）。" },
  { title: "数据质量校验", desc: "注意力校验 + 反向题一致性 + 作答方差检测，识别乱答并提示。" },
  { title: "诚实报告", desc: "认知结果标注为估计值而非 IQ，百分位模型与方法论局限全部公开。" },
];

export const trustPointsEn = [
  { title: "Academic frameworks", desc: "Big Five (IPIP/OCEAN), Multiple Intelligences (Gardner), cognition (Raven / WAIS paradigms)." },
  { title: "Response quality checks", desc: "Attention checks, reverse-item consistency, and variance screening flag careless answers." },
  { title: "Honest reporting", desc: "Cognitive results are labeled as estimates, not IQ; percentile models and limitations are disclosed." },
];

export const reportFeaturesZh = [
  { title: "维度深度解读", desc: "每个维度给出行为描述与场景化建议，而不是一个标签。" },
  { title: "百分位对照", desc: "了解你的得分在人群中的相对位置。" },
  { title: "历史趋势追踪", desc: "多次测评自动对比，看到自己的变化曲线。" },
  { title: "个性化推荐", desc: "基于结果推荐书籍、课程与练习，把洞察变成行动。" },
];

export const reportFeaturesEn = [
  { title: "Deep interpretation", desc: "Behavioral descriptions and practical suggestions per dimension, not just a label." },
  { title: "Percentile comparison", desc: "See where your scores sit relative to others." },
  { title: "History & trends", desc: "Multiple attempts are compared automatically to show your changes over time." },
  { title: "Personalized recommendations", desc: "Books, courses, and exercises matched to your results - turning insight into action." },
];

export function assessmentsFor(lang: Lang): AssessmentCard[] {
  return lang === "zh" ? assessmentsZh : assessmentsEn;
}

export function trustPointsFor(lang: Lang) {
  return lang === "zh" ? trustPointsZh : trustPointsEn;
}

export function reportFeaturesFor(lang: Lang) {
  return lang === "zh" ? reportFeaturesZh : reportFeaturesEn;
}

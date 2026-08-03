import { eqDimensions } from "./questions/eq.ts";

export interface EQInsight {
  key: string;
  score: number;
  titleEn: string;
  titleZh: string;
  descriptionEn: string;
  descriptionZh: string;
  actionsEn: string[];
  actionsZh: string[];
}

const EQ_INSIGHTS: Record<string, Omit<EQInsight, "key" | "score">> = {
  selfAwareness: {
    titleEn: "Self-Awareness",
    titleZh: "自我觉察",
    descriptionEn: "You can name your emotions and see how they shape your decisions.",
    descriptionZh: "你能命名自己的情绪，并看到它如何影响决定。",
    actionsEn: ["Keep a two-line emotion log after important moments.", "Before reacting, name the emotion and the trigger."],
    actionsZh: ["重要时刻后用两行记录情绪日志。", "反应前先说出情绪和触发点。"],
  },
  emotionRegulation: {
    titleEn: "Emotion Regulation",
    titleZh: "情绪调节",
    descriptionEn: "You recover from setbacks and choose responses instead of reacting.",
    descriptionZh: "你能从挫折中恢复，并选择回应而不是直接反应。",
    actionsEn: ["Practice a 60-second reset: breathe, label, choose.", "Protect sleep and movement on high-stress days."],
    actionsZh: ["练习 60 秒重置：呼吸、命名、选择。", "高压日优先保证睡眠和运动。"],
  },
  empathy: {
    titleEn: "Empathy",
    titleZh: "同理心",
    descriptionEn: "You notice how others feel and adjust how you communicate.",
    descriptionZh: "你能察觉他人的感受，并调整沟通方式。",
    actionsEn: ["Ask one more question before offering a solution.", "Reflect back what you heard in your own words."],
    actionsZh: ["给建议前再问一个问题。", "用自己的话复述对方所说。"],
  },
  communication: {
    titleEn: "Communication",
    titleZh: "沟通表达",
    descriptionEn: "You express ideas clearly and adapt your message to the listener.",
    descriptionZh: "你能清楚表达想法，并根据听众调整信息。",
    actionsEn: ["Use the 'point - reason - example' structure for key messages.", "Practice a 30-second version of your main idea."],
    actionsZh: ["用“观点-理由-例子”结构传达关键信息。", "练习把核心想法压缩成 30 秒版本。"],
  },
  conflictResolution: {
    titleEn: "Conflict Resolution",
    titleZh: "冲突处理",
    descriptionEn: "You keep problems separate from people and look for shared solutions.",
    descriptionZh: "你能把问题与人分开，并寻找共同解决方案。",
    actionsEn: ["Use 'I' statements instead of blame.", "Define the outcome you both want before negotiating."],
    actionsZh: ["用“我”开头的表达代替指责。", "谈判前先明确双方都想要的结果。"],
  },
  collaboration: {
    titleEn: "Collaboration",
    titleZh: "合作影响",
    descriptionEn: "You coordinate well, share credit, and raise the quality of team work.",
    descriptionZh: "你擅长协调、分享功劳，并提升团队工作质量。",
    actionsEn: ["Make ownership and deadlines explicit in team tasks.", "Give one specific acknowledgment per week."],
    actionsZh: ["在团队任务中明确负责人和截止时间。", "每周给出一次具体的认可。"],
  },
};

export function getEQInsights(scores: Record<string, number>, limit = 3): EQInsight[] {
  return eqDimensions
    .map((d) => ({
      key: d.key,
      score: Math.round((scores[d.key] || 3) * 20),
      ...EQ_INSIGHTS[d.key],
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getEQGrowth(scores: Record<string, number>, limit = 2): EQInsight[] {
  return eqDimensions
    .map((d) => ({
      key: d.key,
      score: Math.round((scores[d.key] || 3) * 20),
      ...EQ_INSIGHTS[d.key],
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}

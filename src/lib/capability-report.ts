import { capabilityDimensions } from "./questions/capability.ts";

export interface CapabilityInsight {
  key: string;
  score: number;
  titleEn: string;
  titleZh: string;
  descriptionEn: string;
  descriptionZh: string;
  actionsEn: string[];
  actionsZh: string[];
}

const CAP_INSIGHTS: Record<string, Omit<CapabilityInsight, "key" | "score">> = {
  strength: { titleEn: "Strength", titleZh: "力量", descriptionEn: "Physical strength supports demanding daily tasks.", descriptionZh: "力量支撑你完成高要求的日常任务。", actionsEn: ["Add 2 resistance sessions per week.", "Use bodyweight movements to build a base."], actionsZh: ["每周加入 2 次力量训练。", "用自重动作建立基础力量。"] },
  endurance: { titleEn: "Endurance", titleZh: "耐力", descriptionEn: "You sustain activity and energy across a long day.", descriptionZh: "你能在漫长一天中保持活动与精力。", actionsEn: ["Build up to 150 minutes of moderate activity weekly.", "Take a brisk 20-minute walk most days."], actionsZh: ["逐步达到每周 150 分钟中等强度活动。", "大多数日子快走 20 分钟。"] },
  flexibility: { titleEn: "Flexibility", titleZh: "柔韧", descriptionEn: "Movement feels mobile and free of stiffness.", descriptionZh: "身体活动灵活，不易僵硬。", actionsEn: ["Stretch major muscles after workouts.", "Add a 5-minute mobility routine each morning."], actionsZh: ["训练后拉伸主要肌群。", "每天早晨加入 5 分钟活动度练习。"] },
  coordination: { titleEn: "Coordination", titleZh: "协调", descriptionEn: "You learn physical movements and stay balanced.", descriptionZh: "你学习动作快，平衡感好。", actionsEn: ["Try one new sport or skill per season.", "Practice single-leg balance daily."], actionsZh: ["每季度尝试一项新运动或技能。", "每天练习单腿平衡。"] },
  vocabulary: { titleEn: "Vocabulary", titleZh: "词汇", descriptionEn: "Your word range supports reading and precise expression.", descriptionZh: "词汇量支撑阅读与精确表达。", actionsEn: ["Learn 5 new words weekly in context.", "Read one dense article per week."], actionsZh: ["每周在语境中学 5 个新词。", "每周读一篇较难的文章。"] },
  expression: { titleEn: "Expression", titleZh: "表达", descriptionEn: "You write and speak clearly and in order.", descriptionZh: "你能清晰、有条理地写作和表达。", actionsEn: ["Write a short structured paragraph daily.", "Practice explaining a concept aloud in 60 seconds."], actionsZh: ["每天写一段结构清晰的话。", "练习用 60 秒口头解释一个概念。"] },
  comprehension: { titleEn: "Comprehension", titleZh: "理解", descriptionEn: "You grasp dense material and implied meaning.", descriptionZh: "你能抓住密集材料与言外之意。", actionsEn: ["Summarize each article in two sentences.", "Read longer-form nonfiction regularly."], actionsZh: ["每篇文章用两句话总结。", "定期阅读长篇非虚构作品。"] },
  planning: { titleEn: "Planning", titleZh: "计划", descriptionEn: "You break work into steps and meet deadlines.", descriptionZh: "你能拆解任务并按时完成。", actionsEn: ["Write tomorrow's top three priorities tonight.", "Block time for each step on the calendar."], actionsZh: ["每晚写下明天最重要的三件事。", "在日历上为每个步骤预留时间。"] },
  focus: { titleEn: "Focus", titleZh: "专注", descriptionEn: "You concentrate deeply and recover from interruptions.", descriptionZh: "你能深度专注并从干扰中快速恢复。", actionsEn: ["Use 45-minute focused blocks with one task.", "Keep your phone in another room during deep work."], actionsZh: ["用 45 分钟专注块处理单一任务。", "深度工作时把手机放远。"] },
  collaboration: { titleEn: "Collaboration", titleZh: "协作", descriptionEn: "You coordinate, communicate, and support teammates.", descriptionZh: "你能协调、沟通并支持团队成员。", actionsEn: ["Clarify roles and deadlines in group tasks.", "Give one specific piece of positive feedback weekly."], actionsZh: ["团队任务中明确角色与截止时间。", "每周给出一份具体的正面反馈。"] },
  adaptability: { titleEn: "Adaptability", titleZh: "适应", descriptionEn: "You adjust quickly when plans and priorities shift.", descriptionZh: "计划和优先级变化时，你能快速调整。", actionsEn: ["Review and revise plans at fixed checkpoints.", "Practice starting a small task without perfect conditions."], actionsZh: ["在固定节点复盘并修订计划。", "练习在条件不完美时开始小任务。"] },
};

export function getCapabilityStrengths(scores: Record<string, number>, limit = 3): CapabilityInsight[] {
  return capabilityDimensions
    .map((d) => ({ key: d.key, score: Math.round((scores[d.key] || 3) * 20), ...CAP_INSIGHTS[d.key] }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getCapabilityGrowth(scores: Record<string, number>, limit = 2): CapabilityInsight[] {
  return capabilityDimensions
    .map((d) => ({ key: d.key, score: Math.round((scores[d.key] || 3) * 20), ...CAP_INSIGHTS[d.key] }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}

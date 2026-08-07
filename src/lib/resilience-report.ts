import { resilienceDimensions } from "./questions/resilience.ts";

export interface ResilienceInsight {
  key: string;
  score: number;
  titleEn: string;
  titleZh: string;
  descriptionEn: string;
  descriptionZh: string;
  actionsEn: string[];
  actionsZh: string[];
}

const RESILIENCE_INSIGHTS: Record<string, Omit<ResilienceInsight, "key" | "score">> = {
  growthMindset: {
    titleEn: "Growth Mindset",
    titleZh: "成长心态",
    descriptionEn: "You see abilities as developable and treat mistakes as data for improvement.",
    descriptionZh: "你相信能力可以发展，并把错误当作改进的数据。",
    actionsEn: [
      "Pick one skill you avoid and schedule a 25-minute practice block this week; note what you learn from errors.",
      "Replace 'I can't do this' with 'I can't do this yet' in one real task and write the next micro-step.",
      "Ask one person for specific feedback on a recent weakness, then make one adjustment within 48 hours.",
    ],
    actionsZh: [
      "选一件你一直回避的技能，本周安排 25 分钟练习，并记录从错误中学到什么。",
      "在一件真实任务中把「我不会」改成「我暂时还不会」，写下下一步最小动作。",
      "请一个人针对你最近的短板给出具体反馈，并在 48 小时内做出一次调整。",
    ],
  },
  learningAgility: {
    titleEn: "Learning Agility",
    titleZh: "学习敏捷",
    descriptionEn: "You adapt quickly to new contexts and turn experience into better decisions.",
    descriptionZh: "你能快速适应新环境，并把经验转化为更好的决策。",
    actionsEn: [
      "Start one unfamiliar task this week and deliberately try a method you have never used; debrief what worked.",
      "Before your next project, ask two people who have done it for their key lessons, then apply one immediately.",
      "Keep a one-page lessons log and update it within 24 hours after each meaningful task or setback.",
    ],
    actionsZh: [
      "本周开始一件不熟悉的任务，刻意尝试从未用过的方法，结束后复盘哪些有效。",
      "下一个项目开始前，向两位做过类似项目的人请教关键经验，并立刻应用一条。",
      "建立一页「经验记录」，每次重要任务或挫折后 24 小时内更新。",
    ],
  },
  resilience: {
    titleEn: "Resilience",
    titleZh: "心理韧性",
    descriptionEn: "You recover from setbacks and keep functioning under pressure.",
    descriptionZh: "你能从挫折中恢复，并在压力下保持正常运转。",
    actionsEn: [
      "Pick one current stressor and write down what you can control, then take one small action on that list today.",
      "Build a 10-minute recovery routine (breathing, walk, or rest) and use it after the next difficult moment.",
      "Reframe one recent failure as a result, not an identity: write the facts, the lesson, and the next attempt.",
    ],
    actionsZh: [
      "选一个当前压力源，写下你真正能控制的部分，今天先完成其中一件小事。",
      "建立 10 分钟恢复惯例（呼吸、散步或休息），下次遇到困难时刻立刻使用。",
      "把最近一次失败重述为「结果」而不是「身份」：写下事实、教训和下一次尝试。",
    ],
  },
  perseverance: {
    titleEn: "Perseverance",
    titleZh: "坚毅坚持",
    descriptionEn: "You sustain effort toward long-term goals even when progress is slow.",
    descriptionZh: "即使进展缓慢，你也能持续投入长期目标。",
    actionsEn: [
      "Break your biggest active goal into a single weekly milestone and schedule a fixed 30-minute slot for it.",
      "For one boring-but-important task, use a 25-minute timer and refuse to switch until it ends.",
      "Track your progress for 7 days in a simple checklist; finish one small committed task every day.",
    ],
    actionsZh: [
      "把最大的进行中目标拆成一个每周里程碑，并为它固定 30 分钟时间。",
      "选一件枯燥但重要的任务，用 25 分钟计时器坚持到结束，不中途切换。",
      "用简单的清单连续记录 7 天进展，每天完成一项承诺的小任务。",
    ],
  },
};

export function getResilienceInsights(scores: Record<string, number>, limit = 3): ResilienceInsight[] {
  return resilienceDimensions
    .map((d) => ({
      key: d.key,
      score: Math.round((scores[d.key] || 3) * 20),
      ...RESILIENCE_INSIGHTS[d.key],
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getResilienceGrowth(scores: Record<string, number>, limit = 2): ResilienceInsight[] {
  return resilienceDimensions
    .map((d) => ({
      key: d.key,
      score: Math.round((scores[d.key] || 3) * 20),
      ...RESILIENCE_INSIGHTS[d.key],
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}

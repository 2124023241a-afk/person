export type ResilienceKey =
  | "growthMindset"
  | "learningAgility"
  | "resilience"
  | "perseverance";

export interface ResilienceQuestion {
  id: number;
  text: string;
  dimension: ResilienceKey;
  reversed: boolean;
  attentionCheck?: boolean;
  expectedScore?: number;
}

export const resilienceDimensions: Array<{ key: ResilienceKey; label: string; labelZh: string }> = [
  { key: "growthMindset", label: "Growth Mindset", labelZh: "成长心态" },
  { key: "learningAgility", label: "Learning Agility", labelZh: "学习敏捷" },
  { key: "resilience", label: "Resilience", labelZh: "心理韧性" },
  { key: "perseverance", label: "Perseverance", labelZh: "坚毅坚持" },
];

export const resilienceQuestions: ResilienceQuestion[] = [
  { id: 1, text: "I believe I can develop abilities I am not naturally good at.", dimension: "growthMindset", reversed: false },
  { id: 2, text: "When I make a mistake, I see it as a signal to improve rather than proof of failure.", dimension: "growthMindset", reversed: false },
  { id: 3, text: "I seek challenges mainly because they make me better over time.", dimension: "growthMindset", reversed: false },
  { id: 4, text: "I believe talent is mostly fixed and practice has limits.", dimension: "growthMindset", reversed: true },
  { id: 5, text: "Feedback about weakness feels like useful information, not an attack.", dimension: "growthMindset", reversed: false },
  { id: 6, text: "If something is hard at first, I assume I will never master it.", dimension: "growthMindset", reversed: true },
  { id: 7, text: "I enjoy the process of getting better, not just the final result.", dimension: "growthMindset", reversed: false },
  { id: 8, text: "I can quickly pick up the unwritten rules of a new team or role.", dimension: "learningAgility", reversed: false },
  { id: 9, text: "When I enter an unfamiliar situation, I actively try new approaches.", dimension: "learningAgility", reversed: false },
  { id: 10, text: "This is an attention check - please select 'Agree' to confirm you are reading each statement carefully.", dimension: "learningAgility", reversed: false, attentionCheck: true, expectedScore: 4 },
  { id: 11, text: "I prefer to keep doing things the way I always have, even when the context changes.", dimension: "learningAgility", reversed: true },
  { id: 12, text: "I ask for feedback early and adjust before it becomes a problem.", dimension: "learningAgility", reversed: false },
  { id: 13, text: "I learn faster from real experience than from theory alone.", dimension: "learningAgility", reversed: false },
  { id: 14, text: "After a project, I take time to extract lessons for next time.", dimension: "learningAgility", reversed: false },
  { id: 15, text: "Setbacks slow me down, but they do not stop me.", dimension: "resilience", reversed: false },
  { id: 16, text: "I can stay focused on a goal during stressful periods.", dimension: "resilience", reversed: false },
  { id: 17, text: "I bounce back from failure within a day or two.", dimension: "resilience", reversed: false },
  { id: 18, text: "When things go wrong, I tend to replay the problem without acting.", dimension: "resilience", reversed: true },
  { id: 19, text: "I keep perspective by separating a bad result from my worth.", dimension: "resilience", reversed: false },
  { id: 20, text: "This is an attention check - please select 'Disagree' to confirm you are reading each statement carefully.", dimension: "resilience", reversed: false, attentionCheck: true, expectedScore: 2 },
  { id: 21, text: "I use healthy routines (sleep, movement, rest) to manage pressure.", dimension: "resilience", reversed: false },
  { id: 22, text: "I finish important projects even when I lose interest mid-way.", dimension: "perseverance", reversed: false },
  { id: 23, text: "I keep working on a goal for months, not just days.", dimension: "perseverance", reversed: false },
  { id: 24, text: "When a task gets boring, I am quick to switch to something easier.", dimension: "perseverance", reversed: true },
  { id: 25, text: "I show up consistently even when progress is slow.", dimension: "perseverance", reversed: false },
  { id: 26, text: "I set intermediate milestones so long-term goals stay manageable.", dimension: "perseverance", reversed: false },
  { id: 27, text: "I often abandon goals once the initial excitement fades.", dimension: "perseverance", reversed: true },
  { id: 28, text: "Setbacks make me more determined to follow through.", dimension: "perseverance", reversed: false },
  { id: 29, text: "I deliberately put myself in situations where I have to learn something new.", dimension: "learningAgility", reversed: false },
  { id: 30, text: "I can name at least one thing I do to recharge after a demanding week.", dimension: "resilience", reversed: false },
];

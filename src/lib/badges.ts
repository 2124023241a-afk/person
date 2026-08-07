export interface Badge {
  key: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  icon: "brain" | "gauge" | "target" | "zap" | "sparkles" | "crown" | "compass";
  earned: boolean;
}

export interface BadgeInput {
  nBackScore: number | null;
  processingSpeedScore: number | null;
  taskSwitchingScore: number | null;
  cognitiveLabScore: number | null;
  criticalThinkingScore: number | null;
  decisionScore: number | null;
  coreDone: number;
}

export interface BadgeResult {
  badges: Badge[];
  main: Badge | null;
}

export function buildBadges(input: BadgeInput): BadgeResult {
  const has = (v: number | null) => v != null && Number.isFinite(v);
  const high = (v: number | null) => has(v) && (v as number) >= 80;
  const mid = (v: number | null) => has(v) && (v as number) >= 60 && (v as number) < 80;

  const badges: Badge[] = [
    { key: "memory-craftsman", labelEn: "Memory Craftsman", labelZh: "记忆工匠", labelJa: "記憶の匠", icon: "brain", earned: high(input.nBackScore) },
    { key: "speed-ace", labelEn: "Speed Ace", labelZh: "速度先锋", labelJa: "スピードエース", icon: "zap", earned: high(input.processingSpeedScore) },
    { key: "switch-master", labelEn: "Switch Master", labelZh: "切换高手", labelJa: "切替マスター", icon: "target", earned: high(input.taskSwitchingScore) },
    { key: "focus-pro", labelEn: "Focus Pro", labelZh: "专注达人", labelJa: "集中のプロ", icon: "gauge", earned: high(input.cognitiveLabScore) },
    { key: "logic-hunter", labelEn: "Logic Hunter", labelZh: "逻辑猎手", labelJa: "ロジックハンター", icon: "target", earned: high(input.criticalThinkingScore) },
    { key: "decision-maker", labelEn: "Decision Maker", labelZh: "判断家", labelJa: "意思決定の達人", icon: "compass", earned: high(input.decisionScore) },
    { key: "cognition-allrounder", labelEn: "Cognitive All-Rounder", labelZh: "认知全能", labelJa: "認知オールラウンダー", icon: "crown", earned: [input.nBackScore, input.processingSpeedScore, input.taskSwitchingScore, input.cognitiveLabScore, input.criticalThinkingScore, input.decisionScore].every(has) },
    { key: "hexagon", labelEn: "Hexagon Player", labelZh: "六边形战士", labelJa: "六角形の戦士", icon: "sparkles", earned: input.coreDone === 6 },
    { key: "rising-star", labelEn: "Rising Star", labelZh: "潜力新星", labelJa: "期待の新星", icon: "sparkles", earned: [input.nBackScore, input.processingSpeedScore, input.taskSwitchingScore, input.cognitiveLabScore, input.criticalThinkingScore, input.decisionScore].some(mid) },
    { key: "explorer", labelEn: "Explorer", labelZh: "探索者", labelJa: "探検者", icon: "compass", earned: input.coreDone > 0 },
  ];

  const earned = badges.filter((b) => b.earned);
  const scoreBadge = (key: string, score: number | null) => (high(score) ? badges.find((b) => b.key === key) : null);
  const main =
    badges.find((b) => b.key === "hexagon" && b.earned) ??
    badges.find((b) => b.key === "cognition-allrounder" && b.earned) ??
    scoreBadge("memory-craftsman", input.nBackScore) ??
    scoreBadge("speed-ace", input.processingSpeedScore) ??
    scoreBadge("switch-master", input.taskSwitchingScore) ??
    scoreBadge("focus-pro", input.cognitiveLabScore) ??
    scoreBadge("logic-hunter", input.criticalThinkingScore) ??
    scoreBadge("decision-maker", input.decisionScore) ??
    badges.find((b) => b.key === "rising-star" && b.earned) ??
    badges.find((b) => b.key === "explorer" && b.earned) ??
    null;

  return { badges: earned.slice(0, 8), main };
}

export const FUN_FACTS: Array<{ en: string; zh: string; ja: string }> = [
  { en: "Your brain can process a familiar face in about 100 milliseconds.", zh: "大脑识别一张熟悉的面孔大约只需 100 毫秒。", ja: "脳は知っている顔を約100ミリ秒で認識できます。" },
  { en: "Short naps of 10-20 minutes can boost alertness without grogginess.", zh: "10-20 分钟的短午睡能提升清醒度，而且不会昏沉。", ja: "10〜20分の短い仮眠は、眠気を残さず覚醒度を高められます。" },
  { en: "Walking for 10 minutes can temporarily improve creative thinking.", zh: "散步 10 分钟能暂时提升创造性思维。", ja: "10分の散歩は創造的思考を一時的に高めます。" },
  { en: "The brain uses about 20% of your daily energy while resting.", zh: "静息状态下，大脑仍消耗每天约 20% 的能量。", ja: "安静時でも脳は1日の約20%のエネルギーを使います。" },
  { en: "Handwriting notes often improves memory more than typing them.", zh: "手写笔记通常比打字更容易加深记忆。", ja: "手書きのメモは、タイピングよりも記憶を深めることが多いです。" },
  { en: "Switching tasks less often can reduce mental fatigue in the afternoon.", zh: "减少任务切换可以减轻下午的精神疲劳。", ja: "タスク切替を減らすと、午後の精神的疲労を軽減できます。" },
];

import { characterStrengthsDimensions, type CharacterStrengthsKey } from "./questions/character-strengths.ts";
import { characterStrengthsDimensionJa } from "./questions/character-strengths-ja.ts";

export interface CharacterStrengthsInsight {
  key: CharacterStrengthsKey;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  score: number;
  descriptionEn: string;
  descriptionZh: string;
  descriptionJa: string;
  actionEn: string;
  actionZh: string;
  actionJa: string;
}

function build(scores: Record<string, number>): CharacterStrengthsInsight[] {
  return characterStrengthsDimensions
    .map((d) => ({
      key: d.key,
      labelEn: d.label,
      labelZh: d.labelZh,
      labelJa: characterStrengthsDimensionJa[d.key] || d.label,
      score: Math.round((scores[d.key] || 3) * 20),
      descriptionEn: `You reported a ${d.label.toLowerCase()} signature. This strength shows up in how you approach daily choices and relationships.`,
      descriptionZh: `你在「${d.labelZh}」上有较强表现。这一优势会影响你面对日常选择与人际关系的方式。`,
      descriptionJa: `「${characterStrengthsDimensionJa[d.key] || d.label}」の強みが表れています。日々の選択や人間関係の進め方に影響します。`,
      actionEn: `Use ${d.label.toLowerCase()} in one real task this week, then write down what changed.`,
      actionZh: `本周在一件真实任务中运用「${d.labelZh}」，然后写下发生了什么变化。`,
      actionJa: `今週、実際のタスク1つで「${characterStrengthsDimensionJa[d.key] || d.label}」を使い、変化を書き留めましょう。`,
    }))
    .sort((a, b) => b.score - a.score);
}

export function getCharacterStrengthsInsights(scores: Record<string, number>, limit = 5): CharacterStrengthsInsight[] {
  return build(scores).slice(0, limit);
}

export function getCharacterStrengthsGrowth(scores: Record<string, number>, limit = 3): CharacterStrengthsInsight[] {
  return [...build(scores)].reverse().slice(0, limit);
}

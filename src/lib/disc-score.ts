import { DISC_ITEMS } from "./questions/disc.ts";
import type { DiscTrait } from "./questions/disc.ts";

export interface DiscAnswerInput {
  itemId: number;
  side: "left" | "right";
}

export interface DiscScores {
  d: number;
  i: number;
  s: number;
  c: number;
  dominant: DiscTrait;
  secondary: DiscTrait;
  balance: number;
}

export function computeDiscScores(answers: DiscAnswerInput[]): DiscScores {
  const counts: Record<DiscTrait, number> = { D: 0, I: 0, S: 0, C: 0 };
  const byId = new Map(DISC_ITEMS.map((item) => [item.id, item]));

  for (const answer of answers) {
    const item = byId.get(answer.itemId);
    if (!item) continue;
    counts[answer.side === "left" ? item.leftTrait : item.rightTrait] += 1;
  }

  const score = (trait: DiscTrait) => Math.round((counts[trait] / 12) * 100);
  const scores: DiscScores = {
    d: score("D"),
    i: score("I"),
    s: score("S"),
    c: score("C"),
    dominant: "D",
    secondary: "I",
    balance: 0,
  };

  const order: DiscTrait[] = (["D", "I", "S", "C"] as DiscTrait[]).sort((a, b) => counts[b] - counts[a]);
  scores.dominant = order[0];
  scores.secondary = order[1];
  const spread = counts[order[0]] - counts[order[1]];
  scores.balance = Math.max(0, Math.min(100, Math.round(100 - (spread / 12) * 100)));

  return scores;
}

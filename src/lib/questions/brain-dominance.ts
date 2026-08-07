export interface BrainDominanceItem {
  id: number;
  text: string;
  rightBrained: boolean;
}

export const BRAIN_DOMINANCE_ITEMS: BrainDominanceItem[] = [
  { id: 1, text: "When solving a problem, I prefer step-by-step logic over free association.", rightBrained: false },
  { id: 2, text: "I remember faces better than names.", rightBrained: true },
  { id: 3, text: "I like clear rules and predictable routines.", rightBrained: false },
  { id: 4, text: "I often think in pictures and images.", rightBrained: true },
  { id: 5, text: "I prefer structured lists over big-picture ideas.", rightBrained: false },
  { id: 6, text: "I trust my first impression more than detailed analysis.", rightBrained: true },
  { id: 7, text: "I am good at noticing small factual mistakes.", rightBrained: false },
  { id: 8, text: "I learn better by doing than by reading instructions.", rightBrained: true },
  { id: 9, text: "I plan carefully before acting.", rightBrained: false },
  { id: 10, text: "I often express myself through art, music, or movement.", rightBrained: true },
  { id: 11, text: "I enjoy logical puzzles and number games.", rightBrained: false },
  { id: 12, text: "I come up with creative ideas that others find surprising.", rightBrained: true },
];

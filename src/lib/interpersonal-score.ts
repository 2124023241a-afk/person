import { CONFLICT_STYLES, EMPATHY_SUBSCALES, INTERPERSONAL_ITEMS } from "./questions/interpersonal.ts";

export interface InterpersonalScores {
  empathyPerspectiveTaking: number;
  empathyEmpathicConcern: number;
  empathyPersonalDistress: number;
  empathyFantasy: number;
  empathyBalance: number;
  conflictCompeting: number;
  conflictCollaborating: number;
  conflictCompromising: number;
  conflictAvoiding: number;
  conflictAccommodating: number;
  dominantStyle: string;
  secondaryStyle: string;
  styleBalance: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function computeInterpersonalScores(answers: Record<number, number>): InterpersonalScores {
  const empathyBuckets: Record<string, number[]> = {};
  for (const s of EMPATHY_SUBSCALES) empathyBuckets[s.key] = [];
  const styleBuckets: Record<string, number[]> = {};
  for (const s of CONFLICT_STYLES) styleBuckets[s.key] = [];

  for (const item of INTERPERSONAL_ITEMS) {
    if (item.group === "attention") continue;
    const raw = clamp(Number(answers[item.id] ?? 3), 1, 5);
    const value = item.reversed ? 6 - raw : raw;
    if (item.group === "empathy" && item.subscale) empathyBuckets[item.subscale].push(value);
    if (item.group === "conflict" && item.style) styleBuckets[item.style].push(value);
  }

  const avg = (values: number[]) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 3);
  const pct = (values: number[]) => Math.round(avg(values) * 20);

  const empathyPerspectiveTaking = pct(empathyBuckets.perspectiveTaking);
  const empathyEmpathicConcern = pct(empathyBuckets.empathicConcern);
  const empathyPersonalDistress = pct(empathyBuckets.personalDistress);
  const empathyFantasy = pct(empathyBuckets.fantasy);
  const empathyBalance = Math.round((empathyPerspectiveTaking + empathyEmpathicConcern + (100 - empathyPersonalDistress) + empathyFantasy) / 4);

  const styleScores: Record<string, number> = {};
  for (const s of CONFLICT_STYLES) styleScores[s.key] = pct(styleBuckets[s.key]);
  const sorted = [...CONFLICT_STYLES].sort((a, b) => styleScores[b.key] - styleScores[a.key]);
  const dominantStyle = sorted[0]?.key || "collaborating";
  const secondaryStyle = sorted[1]?.key || dominantStyle;
  const styleBalance = Math.round(styleScores[dominantStyle] - styleScores[secondaryStyle]);

  return {
    empathyPerspectiveTaking,
    empathyEmpathicConcern,
    empathyPersonalDistress,
    empathyFantasy,
    empathyBalance,
    conflictCompeting: styleScores.competing,
    conflictCollaborating: styleScores.collaborating,
    conflictCompromising: styleScores.compromising,
    conflictAvoiding: styleScores.avoiding,
    conflictAccommodating: styleScores.accommodating,
    dominantStyle,
    secondaryStyle,
    styleBalance,
  };
}

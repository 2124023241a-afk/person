import { CHRONOTYPE_LABELS } from "./questions/chronotype-zh.ts";
import { BRAIN_TYPE_LABELS } from "./questions/brain-dominance-zh.ts";
import { LEARNING_STYLE_TYPE_LABELS } from "./questions/learning-style-zh.ts";
import type { Lang } from "./i18n";

export function funTypeLabel(kind: "chronotype" | "brain" | "learning", key: string, lang: Lang): string {
  const map =
    kind === "chronotype" ? CHRONOTYPE_LABELS :
    kind === "brain" ? BRAIN_TYPE_LABELS :
    LEARNING_STYLE_TYPE_LABELS;
  const item = map[key];
  if (!item) return key;
  return lang === "ja" ? item.ja : lang === "zh" ? item.zh : item.en;
}

export interface LikertBankItem {
  id: number;
  dimension?: string;
  reversed?: boolean;
  attentionCheck?: boolean;
  expectedScore?: number;
}

export interface ValidatedLikertAnswer {
  questionId: number;
  dimension: string;
  score: number;
  rawScore: number;
  reversed: boolean;
  attentionCheck: boolean;
  expectedScore?: number;
  [key: string]: unknown;
}

export type LikertValidation =
  | { ok: true; items: ValidatedLikertAnswer[] }
  | { ok: false; error: string };

export function validateLikertAnswers(
  answers: unknown,
  bank: LikertBankItem[],
  min = 1,
  max = 5
): LikertValidation {
  if (!Array.isArray(answers) || answers.length !== bank.length) {
    return { ok: false, error: bank.length + " answers required" };
  }
  const byId = new Map(bank.map((q) => [q.id, q]));
  const seen = new Set<number>();
  const items: ValidatedLikertAnswer[] = [];

  for (const raw of answers) {
    if (!raw || typeof raw !== "object") return { ok: false, error: "Invalid answer" };
    const a = raw as Record<string, unknown>;
    const questionId = Number(a.questionId);
    if (!Number.isInteger(questionId)) return { ok: false, error: "Invalid questionId" };
    const bankItem = byId.get(questionId);
    if (!bankItem) return { ok: false, error: "Unknown questionId: " + questionId };
    if (seen.has(questionId)) return { ok: false, error: "Duplicate questionId: " + questionId };
    seen.add(questionId);

    if (a.dimension !== undefined && bankItem.dimension && String(a.dimension) !== bankItem.dimension) {
      return { ok: false, error: "Dimension mismatch for questionId: " + questionId };
    }

    const rawScore = a.rawScore !== undefined ? Number(a.rawScore) : Number(a.score);
    if (!Number.isFinite(rawScore) || rawScore < min || rawScore > max) {
      return { ok: false, error: "Invalid score for questionId: " + questionId };
    }

    const score = bankItem.reversed ? max + min - rawScore : rawScore;
    items.push({
      questionId,
      dimension: bankItem.dimension || String(a.dimension || ""),
      score,
      rawScore,
      reversed: !!bankItem.reversed,
      attentionCheck: !!bankItem.attentionCheck,
      expectedScore: bankItem.expectedScore,
    });
  }

  return { ok: true, items };
}

export interface RecordItemBounds {
  id: number;
  min: number;
  max: number;
}

export type RecordValidation =
  | { ok: true; values: Record<string, number> }
  | { ok: false; error: string };

export function validateRecordAnswers(
  answers: unknown,
  items: RecordItemBounds[]
): RecordValidation {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    return { ok: false, error: "Invalid data" };
  }
  const record = answers as Record<string, unknown>;
  if (Object.keys(record).length !== items.length) {
    return { ok: false, error: "Invalid data" };
  }

  const values: Record<string, number> = {};
  for (const item of items) {
    const value = Number(record[String(item.id)]);
    if (!Number.isFinite(value) || value < item.min || value > item.max) {
      return { ok: false, error: "Invalid value for item: " + item.id };
    }
    values[String(item.id)] = value;
  }
  return { ok: true, values };
}

export interface ChoiceBankItem {
  id: number;
  options?: unknown[];
}

export type ChoiceValidation =
  | { ok: true; items: Array<Record<string, unknown>> }
  | { ok: false; error: string };

export function validateChoiceAnswers(
  answers: unknown,
  bank: ChoiceBankItem[],
  getId: (a: Record<string, unknown>) => number | null,
  isValid: (a: Record<string, unknown>, item: ChoiceBankItem) => boolean
): ChoiceValidation {
  if (!Array.isArray(answers) || answers.length !== bank.length) {
    return { ok: false, error: "Invalid data" };
  }
  const byId = new Map(bank.map((b) => [b.id, b]));
  const seen = new Set<number>();
  const items: Array<Record<string, unknown>> = [];

  for (const raw of answers) {
    if (!raw || typeof raw !== "object") return { ok: false, error: "Invalid data" };
    const a = raw as Record<string, unknown>;
    const id = getId(a);
    if (id === null || !Number.isInteger(id) || !byId.has(id)) {
      return { ok: false, error: "Invalid item id" };
    }
    if (seen.has(id)) return { ok: false, error: "Duplicate item id" };
    seen.add(id);
    const item = byId.get(id)!;
    if (!isValid(a, item)) return { ok: false, error: "Invalid choice" };
    items.push(a);
  }

  return { ok: true, items };
}

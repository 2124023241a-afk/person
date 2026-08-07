export type Field = string | { key: string; normalize?: (value: unknown) => unknown };

export type QualityMode = "none" | "full" | "warnings";

export function pickFields(row: unknown, fields: Field[]): Record<string, unknown> {
  const r = row as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const field of fields) {
    const key = typeof field === "string" ? field : field.key;
    const value = typeof field === "string" ? r[key] : field.normalize ? field.normalize(r[field.key]) : r[field.key];
    out[key] = value;
  }
  return out;
}

export interface HistoryBodyOptions {
  fields: Field[];
  limit?: number;
  responseKey?: "assessments" | "items";
  countKey?: "count" | "total";
  includeHasMore?: boolean;
}

export function buildHistoryBody(all: unknown[], options: HistoryBodyOptions): Record<string, unknown> {
  const {
    fields,
    limit = Number.POSITIVE_INFINITY,
    responseKey = "assessments",
    countKey = "count",
    includeHasMore = Number.isFinite(limit),
  } = options;
  const body: Record<string, unknown> = {
    [responseKey]: all.slice(0, limit).map((r) => pickFields(r, fields)),
    [countKey]: all.length,
  };
  if (includeHasMore) body.hasMore = all.length > limit;
  return body;
}

export function qualityValue(record: unknown, mode: QualityMode): unknown {
  if (!record) return null;
  const q = (record as Record<string, unknown>).quality;
  if (mode === "warnings") {
    if (q && typeof q === "object" && "warnings" in q) return q.warnings;
    return null;
  }
  return q ?? null;
}

export interface LatestBodyOptions {
  fields: Field[];
  quality?: QualityMode;
  recordQuality?: QualityMode;
  emptyOnMissing?: boolean;
}

export function buildLatestBody(
  current: unknown,
  previous: unknown,
  total: number,
  options: LatestBodyOptions
): { body: Record<string, unknown>; missing: boolean } {
  const {
    fields,
    quality = "none",
    recordQuality = "none",
    emptyOnMissing = false,
  } = options;
  if (!current) {
    if (emptyOnMissing) {
      const body: Record<string, unknown> = { current: null, previous: null, totalAssessments: 0 };
      if (quality !== "none") body.quality = null;
      return { body, missing: true };
    }
    return { body: {}, missing: true };
  }
  const shape = (r: unknown) => {
    const out = pickFields(r, fields);
    if (recordQuality !== "none") out.quality = qualityValue(r, recordQuality);
    return out;
  };
  const body: Record<string, unknown> = {
    current: shape(current),
    previous: previous ? shape(previous) : null,
    totalAssessments: total,
  };
  if (quality !== "none") body.quality = qualityValue(current, quality);
  return { body, missing: false };
}

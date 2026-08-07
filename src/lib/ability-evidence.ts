export type EvidenceTier = "A" | "B" | "C" | "D";

export interface AbilityMetric {
  key: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  tier: EvidenceTier;
  score: number;
  detail: string;
  detailZh?: string;
  detailJa?: string;
  enterpriseReady: boolean;
}

export interface AbilityEvidenceProfile {
  metrics: AbilityMetric[];
  enterprise: AbilityMetric[];
  credibilityIndex: number;
}

const TIER_WEIGHT: Record<EvidenceTier, number> = { A: 1, B: 0.9, C: 0.6, D: 0 };

export function credibilityIndex(metrics: AbilityMetric[]): number {
  const usable = metrics.filter((m) => m.enterpriseReady && m.tier !== "D");
  if (usable.length === 0) return 0;
  const total = usable.reduce((sum, m) => sum + m.score * TIER_WEIGHT[m.tier], 0);
  const weight = usable.reduce((sum, m) => sum + TIER_WEIGHT[m.tier], 0);
  return Math.round(total / weight);
}

export function enterpriseMetrics(metrics: AbilityMetric[]): AbilityMetric[] {
  return metrics.filter((m) => m.enterpriseReady && m.tier !== "D");
}

export function buildAbilityProfile(metrics: AbilityMetric[]): AbilityEvidenceProfile {
  return {
    metrics,
    enterprise: enterpriseMetrics(metrics),
    credibilityIndex: credibilityIndex(metrics),
  };
}

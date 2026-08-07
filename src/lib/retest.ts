export interface RetestScoreRow {
  createdAt: string;
  scores: Record<string, number>;
}

export interface RetestStats {
  pairs: number;
  reliability: number | null;
}

export function pearson(xs: number[], ys: number[]): number | null {
  if (xs.length < 2 || xs.length !== ys.length) return null;
  const n = xs.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  if (denX === 0 || denY === 0) return null;
  const r = num / Math.sqrt(denX * denY);
  return Number.isFinite(r) ? Math.round(r * 100) / 100 : null;
}

export function computeRetestStats(historiesByUser: RetestScoreRow[][]): RetestStats {
  const dimensions = new Set<string>();
  const firstScores: Record<string, number[]> = {};
  const secondScores: Record<string, number[]> = {};
  let pairs = 0;

  for (const history of historiesByUser) {
    const sorted = [...history].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    for (let i = 0; i + 1 < sorted.length; i++) {
      const first = sorted[i];
      const second = sorted[i + 1];
      const daysBetween = Math.max(0, Math.floor(
        (new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()) / 86400000
      ));
      if (daysBetween < 7) continue;
      pairs += 1;
      for (const [dim, value] of Object.entries(first.scores)) {
        const secondValue = second.scores[dim];
        if (!Number.isFinite(value) || !Number.isFinite(secondValue)) continue;
        dimensions.add(dim);
        (firstScores[dim] ||= []).push(value);
        (secondScores[dim] ||= []).push(secondValue);
      }
    }
  }

  if (pairs === 0) return { pairs: 0, reliability: null };

  const reliabilities: number[] = [];
  for (const dim of dimensions) {
    const a = firstScores[dim];
    const b = secondScores[dim];
    if (!a || !b || a.length < 5) continue;
    const r = pearson(a, b);
    if (r != null) reliabilities.push(r);
  }
  if (reliabilities.length === 0) return { pairs, reliability: null };
  const mean = reliabilities.reduce((sum, r) => sum + r, 0) / reliabilities.length;
  return { pairs, reliability: Math.round(mean * 100) / 100 };
}

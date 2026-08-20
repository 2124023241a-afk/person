export interface TeamRoleFit {
  roleKey: string;
  nameEn: string;
  nameZh: string;
  nameJa: string;
  fitScore: number;
  coverage: number;
}

export interface TeamEvidence {
  objectiveTasks: number;
  portfolioItems: number;
  coursesDone: number;
  lessonsDone: number;
  reviews: number;
  streak: number;
}

export interface TeamCandidateProfile {
  token: string;
  name: string;
  sharedAt: string;
  topRole: TeamRoleFit | null;
  roles: TeamRoleFit[];
  credibility: number;
  evidenceChain: TeamEvidence;
}

export interface TeamRoleAggregate {
  roleKey: string;
  nameEn: string;
  nameZh: string;
  nameJa: string;
  averageFit: number;
  coverageCount: number;
}

export interface TeamSummary {
  candidateCount: number;
  averageTopFit: number;
  averageCredibility: number;
  topRoleKey: string | null;
  topRoleCount: number;
  topRoleShare: number;
  evidenceTotals: TeamEvidence;
  roleFit: TeamRoleAggregate[];
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function extractShareToken(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      const match = url.pathname.match(/\/share\/([^/?#]+)\/?$/);
      if (!match) return null;
      const token = decodeURIComponent(match[1]);
      return /^[A-Za-z0-9_-]+$/.test(token) ? token : null;
    } catch {
      return null;
    }
  }
  return /^[A-Za-z0-9_-]+$/.test(trimmed) ? trimmed : null;
}

export function parseShareInput(input: string): string[] {
  const seen = new Set<string>();
  const tokens: string[] = [];
  for (const part of input.split(/[\s,;]+/)) {
    const token = extractShareToken(part);
    if (token && !seen.has(token)) {
      seen.add(token);
      tokens.push(token);
    }
  }
  return tokens;
}

export function buildTeamSummary(profiles: TeamCandidateProfile[]): TeamSummary {
  const withTopRole = profiles.filter((p) => p.topRole);
  const averageTopFit = withTopRole.length
    ? round1(withTopRole.reduce((sum, p) => sum + (p.topRole?.fitScore || 0), 0) / withTopRole.length)
    : 0;
  const averageCredibility = profiles.length
    ? round1(profiles.reduce((sum, p) => sum + (p.credibility || 0), 0) / profiles.length)
    : 0;

  const topCounts = new Map<string, number>();
  for (const p of withTopRole) {
    const key = p.topRole?.roleKey;
    if (key) topCounts.set(key, (topCounts.get(key) || 0) + 1);
  }
  let topRoleKey: string | null = null;
  let topRoleCount = 0;
  for (const [key, count] of topCounts) {
    if (count > topRoleCount) {
      topRoleKey = key;
      topRoleCount = count;
    }
  }

  const roleMap = new Map<string, TeamRoleAggregate & { fitTotal: number }>();
  for (const p of profiles) {
    for (const role of p.roles) {
      const existing = roleMap.get(role.roleKey);
      if (existing) {
        existing.fitTotal += role.fitScore;
        existing.coverageCount += 1;
      } else {
        roleMap.set(role.roleKey, {
          roleKey: role.roleKey,
          nameEn: role.nameEn,
          nameZh: role.nameZh,
          nameJa: role.nameJa,
          averageFit: 0,
          coverageCount: 1,
          fitTotal: role.fitScore,
        });
      }
    }
  }

  const roleFit = [...roleMap.values()]
    .map(({ fitTotal, coverageCount, ...role }) => ({
      ...role,
      coverageCount,
      averageFit: round1(fitTotal / coverageCount),
    }))
    .sort((a, b) => b.averageFit - a.averageFit || b.coverageCount - a.coverageCount);

  const evidenceTotals: TeamEvidence = profiles.reduce(
    (totals, p) => ({
      objectiveTasks: totals.objectiveTasks + p.evidenceChain.objectiveTasks,
      portfolioItems: totals.portfolioItems + p.evidenceChain.portfolioItems,
      coursesDone: totals.coursesDone + p.evidenceChain.coursesDone,
      lessonsDone: totals.lessonsDone + p.evidenceChain.lessonsDone,
      reviews: totals.reviews + p.evidenceChain.reviews,
      streak: Math.max(totals.streak, p.evidenceChain.streak),
    }),
    { objectiveTasks: 0, portfolioItems: 0, coursesDone: 0, lessonsDone: 0, reviews: 0, streak: 0 }
  );

  return {
    candidateCount: profiles.length,
    averageTopFit,
    averageCredibility,
    topRoleKey,
    topRoleCount,
    topRoleShare: withTopRole.length ? round1((topRoleCount / withTopRole.length) * 100) : 0,
    evidenceTotals,
    roleFit,
  };
}

function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function teamToCsv(profiles: TeamCandidateProfile[]): string {
  const header = [
    "token",
    "name",
    "sharedAt",
    "topRoleKey",
    "topRoleEn",
    "topRoleZh",
    "topRoleJa",
    "fitScore",
    "coverage",
    "credibility",
    "objectiveTasks",
    "portfolioItems",
    "coursesDone",
    "lessonsDone",
    "reviews",
    "streak",
  ];
  const rows = profiles.map((p) => [
    p.token,
    p.name,
    p.sharedAt,
    p.topRole?.roleKey || "",
    p.topRole?.nameEn || "",
    p.topRole?.nameZh || "",
    p.topRole?.nameJa || "",
    p.topRole?.fitScore ?? "",
    p.topRole?.coverage ?? "",
    p.credibility ?? "",
    p.evidenceChain.objectiveTasks,
    p.evidenceChain.portfolioItems,
    p.evidenceChain.coursesDone,
    p.evidenceChain.lessonsDone,
    p.evidenceChain.reviews,
    p.evidenceChain.streak,
  ]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}

export interface TeamTraitInsight {
  key: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  score: number;
}

export interface TeamRoleFit {
  roleKey: string;
  nameEn: string;
  nameZh: string;
  nameJa: string;
  fitScore: number;
  coverage: number;
  strengths?: TeamTraitInsight[];
  gaps?: TeamTraitInsight[];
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

export type TeamSortKey = "fit" | "credibility" | "evidence" | "recent" | "name";

export interface TeamRoleOption {
  roleKey: string;
  nameEn: string;
  nameZh: string;
  nameJa: string;
  candidateCount: number;
}

export interface TeamScreening {
  focusRoleKey: string | null;
  sortBy: TeamSortKey;
  shortlistedOnly: boolean;
  shortlisted: readonly string[];
}

export interface TeamFocusSummary {
  roleKey: string;
  nameEn: string;
  nameZh: string;
  nameJa: string;
  candidateCount: number;
  averageFit: number;
  bestFit: number;
  bestName: string;
  commonGaps: TeamTraitInsight[];
}

export interface TeamCsvOptions {
  shortlisted?: readonly string[];
}

export function candidateFitForRole(candidate: TeamCandidateProfile, roleKey: string | null): TeamRoleFit | null {
  if (!roleKey) return candidate.topRole;
  return candidate.roles.find((role) => role.roleKey === roleKey) ?? null;
}

export function candidateEvidenceTotal(candidate: TeamCandidateProfile): number {
  const evidence = candidate.evidenceChain;
  return evidence.objectiveTasks + evidence.portfolioItems + evidence.coursesDone + evidence.lessonsDone + evidence.reviews;
}

function roleFitScore(candidate: TeamCandidateProfile, focusRoleKey: string | null): number {
  return candidateFitForRole(candidate, focusRoleKey)?.fitScore ?? -1;
}

function compareName(a: TeamCandidateProfile, b: TeamCandidateProfile): number {
  return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
}

export function listTeamRoles(candidates: readonly TeamCandidateProfile[]): TeamRoleOption[] {
  const roles = new Map<string, TeamRoleOption>();
  for (const candidate of candidates) {
    for (const role of candidate.roles) {
      const existing = roles.get(role.roleKey);
      if (existing) {
        existing.candidateCount += 1;
      } else {
        roles.set(role.roleKey, {
          roleKey: role.roleKey,
          nameEn: role.nameEn,
          nameZh: role.nameZh,
          nameJa: role.nameJa,
          candidateCount: 1,
        });
      }
    }
  }
  return [...roles.values()].sort(
    (a, b) => b.candidateCount - a.candidateCount || a.nameEn.localeCompare(b.nameEn, "en")
  );
}

export function screenTeamCandidates(
  candidates: readonly TeamCandidateProfile[],
  screening: TeamScreening
): TeamCandidateProfile[] {
  const shortlisted = new Set(screening.shortlisted);
  const visible = candidates.filter((candidate) => {
    if (screening.focusRoleKey && !candidate.roles.some((role) => role.roleKey === screening.focusRoleKey)) {
      return false;
    }
    if (screening.shortlistedOnly && !shortlisted.has(candidate.token)) return false;
    return true;
  });

  const list = [...visible];
  list.sort((a, b) => {
    switch (screening.sortBy) {
      case "credibility":
        return (
          b.credibility - a.credibility ||
          roleFitScore(b, screening.focusRoleKey) - roleFitScore(a, screening.focusRoleKey) ||
          compareName(a, b)
        );
      case "evidence":
        return (
          candidateEvidenceTotal(b) - candidateEvidenceTotal(a) ||
          roleFitScore(b, screening.focusRoleKey) - roleFitScore(a, screening.focusRoleKey) ||
          compareName(a, b)
        );
      case "recent":
        return (b.sharedAt || "").localeCompare(a.sharedAt || "") || compareName(a, b);
      case "name":
        return compareName(a, b);
      case "fit":
      default:
        return (
          roleFitScore(b, screening.focusRoleKey) - roleFitScore(a, screening.focusRoleKey) ||
          b.credibility - a.credibility ||
          compareName(a, b)
        );
    }
  });
  return list;
}

export function buildFocusSummary(
  candidates: readonly TeamCandidateProfile[],
  focusRoleKey: string | null
): TeamFocusSummary | null {
  if (!focusRoleKey) return null;
  const matches = candidates
    .map((candidate) => ({ candidate, role: candidate.roles.find((role) => role.roleKey === focusRoleKey) }))
    .filter((entry): entry is { candidate: TeamCandidateProfile; role: TeamRoleFit } => Boolean(entry.role));
  if (matches.length === 0) return null;

  const averageFit = round1(matches.reduce((sum, entry) => sum + entry.role.fitScore, 0) / matches.length);
  let best = matches[0];
  for (const entry of matches) {
    if (entry.role.fitScore > best.role.fitScore) best = entry;
  }

  const gapCounts = new Map<string, { insight: TeamTraitInsight; count: number }>();
  for (const entry of matches) {
    for (const gap of entry.role.gaps ?? []) {
      const existing = gapCounts.get(gap.key);
      if (existing) existing.count += 1;
      else gapCounts.set(gap.key, { insight: gap, count: 1 });
    }
  }
  const commonGaps = [...gapCounts.values()]
    .sort((a, b) => b.count - a.count || a.insight.score - b.insight.score)
    .slice(0, 3)
    .map((entry) => entry.insight);

  return {
    roleKey: focusRoleKey,
    nameEn: best.role.nameEn,
    nameZh: best.role.nameZh,
    nameJa: best.role.nameJa,
    candidateCount: matches.length,
    averageFit,
    bestFit: best.role.fitScore,
    bestName: best.candidate.name,
    commonGaps,
  };
}

export function teamToCsv(profiles: TeamCandidateProfile[], options: TeamCsvOptions = {}): string {
  const shortlisted = new Set(options.shortlisted ?? []);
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
    "shortlisted",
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
    shortlisted.has(p.token) ? "yes" : "no",
  ]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}

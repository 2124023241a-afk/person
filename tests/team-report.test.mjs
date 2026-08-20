import test from "node:test";
import assert from "node:assert/strict";

const { extractShareToken, parseShareInput, buildTeamSummary, teamToCsv } = await import("../src/lib/team-report.ts");

const candidate = (overrides = {}) => ({
  token: "token-a",
  name: "Alex",
  sharedAt: "2026-08-09T08:00:00.000Z",
  topRole: { roleKey: "data-analyst", nameEn: "Data Analyst", nameZh: "数据分析师", nameJa: "データアナリスト", fitScore: 82, coverage: 76 },
  roles: [
    { roleKey: "data-analyst", nameEn: "Data Analyst", nameZh: "数据分析师", nameJa: "データアナリスト", fitScore: 82, coverage: 76 },
    { roleKey: "software-engineer", nameEn: "Software Engineer", nameZh: "软件工程师", nameJa: "ソフトウェアエンジニア", fitScore: 74, coverage: 70 },
  ],
  credibility: 88,
  evidenceChain: { objectiveTasks: 3, portfolioItems: 2, coursesDone: 1, lessonsDone: 5, reviews: 2, streak: 6 },
  ...overrides,
});

test("team report: share input extracts tokens from URLs and bare values", () => {
  assert.equal(extractShareToken("https://localhost:3005/share/abc123"), "abc123");
  assert.equal(extractShareToken("https://mindquest.example/share/abc_123/"), "abc_123");
  assert.equal(extractShareToken("abc-123"), "abc-123");
  assert.equal(extractShareToken("https://example.com/other/abc123"), null);
  assert.equal(extractShareToken("not a token"), null);
  assert.equal(extractShareToken(""), null);
});

test("team report: parseShareInput deduplicates and skips invalid parts", () => {
  const tokens = parseShareInput(
    "https://localhost:3005/share/a1 a1,https://localhost:3005/share/b2\nbad!token c3"
  );
  assert.deepEqual(tokens, ["a1", "b2", "c3"]);
});

test("team report: summary averages fit, ranks roles, and totals evidence", () => {
  const summary = buildTeamSummary([
    candidate(),
    candidate({
      token: "token-b",
      name: "Bo",
      topRole: { roleKey: "software-engineer", nameEn: "Software Engineer", nameZh: "软件工程师", nameJa: "ソフトウェアエンジニア", fitScore: 90, coverage: 80 },
      roles: [
        { roleKey: "software-engineer", nameEn: "Software Engineer", nameZh: "软件工程师", nameJa: "ソフトウェアエンジニア", fitScore: 90, coverage: 80 },
        { roleKey: "data-analyst", nameEn: "Data Analyst", nameZh: "数据分析师", nameJa: "データアナリスト", fitScore: 70, coverage: 64 },
      ],
      credibility: 64,
      evidenceChain: { objectiveTasks: 6, portfolioItems: 4, coursesDone: 3, lessonsDone: 12, reviews: 4, streak: 18 },
    }),
  ]);

  assert.equal(summary.candidateCount, 2);
  assert.equal(summary.averageTopFit, 86);
  assert.equal(summary.averageCredibility, 76);
  assert.equal(summary.topRoleKey, "data-analyst");
  assert.equal(summary.topRoleCount, 1);
  assert.equal(summary.topRoleShare, 50);
  assert.deepEqual(summary.evidenceTotals, {
    objectiveTasks: 9,
    portfolioItems: 6,
    coursesDone: 4,
    lessonsDone: 17,
    reviews: 6,
    streak: 18,
  });
  assert.equal(summary.roleFit[0].roleKey, "software-engineer");
  assert.equal(summary.roleFit[0].averageFit, 82);
  assert.equal(summary.roleFit[0].coverageCount, 2);
  assert.equal(summary.roleFit[1].averageFit, 76);
});

test("team report: summary handles empty and partial candidate lists", () => {
  const empty = buildTeamSummary([]);
  assert.equal(empty.candidateCount, 0);
  assert.equal(empty.averageTopFit, 0);
  assert.equal(empty.topRoleKey, null);
  assert.deepEqual(empty.roleFit, []);

  const partial = buildTeamSummary([candidate({ topRole: null, roles: [] })]);
  assert.equal(partial.averageTopFit, 0);
  assert.equal(partial.topRoleKey, null);
  assert.equal(partial.roleFit.length, 0);
});

test("team report: csv escapes commas, quotes, and newlines", () => {
  const csv = teamToCsv([
    candidate({ name: 'Han, "Solo"\nLead' }),
  ]);
  assert.match(csv, /^token,name,sharedAt,topRoleKey,topRoleEn/);
  assert.match(csv, /"Han, ""Solo""\nLead"/);
  assert.ok(csv.includes("data-analyst"));
});

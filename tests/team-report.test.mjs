import test from "node:test";
import assert from "node:assert/strict";

const {
  extractShareToken,
  parseShareInput,
  buildTeamSummary,
  buildFocusSummary,
  candidateEvidenceTotal,
  candidateFitForRole,
  listTeamRoles,
  screenTeamCandidates,
  teamToCsv,
} = await import("../src/lib/team-report.ts");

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

test("team report: csv marks shortlisted candidates in a trailing column", () => {
  const csv = teamToCsv(
    [candidate(), candidate({ token: "token-b", name: "Bo" })],
    { shortlisted: ["token-b"] }
  );
  const [header, first, second] = csv.split("\n");
  assert.ok(header.endsWith("shortlisted"));
  assert.ok(first.endsWith(",no"));
  assert.ok(second.endsWith(",yes"));
  const plain = teamToCsv([candidate()]);
  assert.ok(plain.split("\n")[1].endsWith(",no"));
});

const softwareEngineer = { roleKey: "software-engineer", nameEn: "Software Engineer", nameZh: "软件工程师", nameJa: "ソフトウェアエンジニア", fitScore: 74, coverage: 70 };

test("team report: candidateFitForRole resolves focus roles and falls back to top role", () => {
  const alex = candidate();
  assert.equal(candidateFitForRole(alex, "software-engineer")?.fitScore, 74);
  assert.equal(candidateFitForRole(alex, null)?.fitScore, 82);
  assert.equal(candidateFitForRole(alex, "product-manager"), null);
});

test("team report: candidateEvidenceTotal sums the evidence chain", () => {
  assert.equal(candidateEvidenceTotal(candidate()), 13);
  assert.equal(
    candidateEvidenceTotal(
      candidate({ evidenceChain: { objectiveTasks: 6, portfolioItems: 4, coursesDone: 3, lessonsDone: 12, reviews: 4, streak: 18 } })
    ),
    29
  );
});

test("team report: listTeamRoles counts candidates per role", () => {
  const roles = listTeamRoles([
    candidate(),
    candidate({ token: "token-b", name: "Bo", topRole: { roleKey: "software-engineer", nameEn: "Software Engineer", nameZh: "软件工程师", nameJa: "ソフトウェアエンジニア", fitScore: 90, coverage: 80 }, roles: [{ roleKey: "software-engineer", nameEn: "Software Engineer", nameZh: "软件工程师", nameJa: "ソフトウェアエンジニア", fitScore: 90, coverage: 80 }] }),
  ]);
  assert.equal(roles.length, 2);
  assert.equal(roles[0].roleKey, "software-engineer");
  assert.equal(roles[0].candidateCount, 2);
  assert.equal(roles[1].roleKey, "data-analyst");
  assert.equal(roles[1].candidateCount, 1);
});

test("team report: screening sorts by focus fit, credibility, evidence, recency, and name", () => {
  const alex = candidate();
  const bo = candidate({
    token: "token-b",
    name: "Bo",
    sharedAt: "2026-08-10T08:00:00.000Z",
    credibility: 64,
    evidenceChain: { objectiveTasks: 6, portfolioItems: 4, coursesDone: 3, lessonsDone: 12, reviews: 4, streak: 18 },
    topRole: { ...softwareEngineer, fitScore: 90, coverage: 80 },
    roles: [{ ...softwareEngineer, fitScore: 90, coverage: 80 }],
  });
  const base = { focusRoleKey: null, sortBy: "fit", shortlistedOnly: false, shortlisted: [] };

  const focusFit = screenTeamCandidates([alex, bo], { ...base, focusRoleKey: "software-engineer" });
  assert.deepEqual(focusFit.map((c) => c.token), ["token-b", "token-a"]);

  const topFit = screenTeamCandidates([bo, alex], base);
  assert.deepEqual(topFit.map((c) => c.token), ["token-b", "token-a"]);

  const credibility = screenTeamCandidates([bo, alex], { ...base, sortBy: "credibility" });
  assert.deepEqual(credibility.map((c) => c.token), ["token-a", "token-b"]);

  const evidence = screenTeamCandidates([alex, bo], { ...base, sortBy: "evidence" });
  assert.deepEqual(evidence.map((c) => c.token), ["token-b", "token-a"]);

  const recent = screenTeamCandidates([alex, bo], { ...base, sortBy: "recent" });
  assert.deepEqual(recent.map((c) => c.token), ["token-b", "token-a"]);

  const name = screenTeamCandidates([bo, alex], { ...base, sortBy: "name" });
  assert.deepEqual(name.map((c) => c.token), ["token-a", "token-b"]);

  const original = [bo, alex];
  screenTeamCandidates(original, { ...base, sortBy: "name" });
  assert.deepEqual(original.map((c) => c.token), ["token-b", "token-a"]);
});

test("team report: screening filters by focus role and shortlist", () => {
  const alex = candidate();
  const bo = candidate({ token: "token-b", name: "Bo" });
  const base = { focusRoleKey: null, sortBy: "fit", shortlistedOnly: false, shortlisted: [] };

  const dataOnly = screenTeamCandidates(
    [bo, alex],
    { ...base, focusRoleKey: "data-analyst" }
  );
  assert.deepEqual(dataOnly.map((c) => c.token), ["token-a", "token-b"]);

  const shortlisted = screenTeamCandidates([alex, bo], { ...base, shortlistedOnly: true, shortlisted: ["token-b"] });
  assert.deepEqual(shortlisted.map((c) => c.token), ["token-b"]);

  const empty = screenTeamCandidates([alex, bo], { ...base, shortlistedOnly: true, shortlisted: [] });
  assert.deepEqual(empty, []);

  const noMatch = screenTeamCandidates([alex, bo], { ...base, focusRoleKey: "product-manager" });
  assert.deepEqual(noMatch, []);
});

test("team report: focus summary averages fit, picks the best candidate, and ranks common gaps", () => {
  const gap = (key, labelEn, score) => ({ key, labelEn, labelZh: labelEn, labelJa: labelEn, score });
  const alex = candidate({
    roles: [
      { roleKey: "data-analyst", nameEn: "Data Analyst", nameZh: "数据分析师", nameJa: "データアナリスト", fitScore: 82, coverage: 76, gaps: [gap("logicalMathematical", "Logical-Math", 40)] },
      softwareEngineer,
    ],
  });
  const bo = candidate({
    token: "token-b",
    name: "Bo",
    roles: [
      { roleKey: "software-engineer", nameEn: "Software Engineer", nameZh: "软件工程师", nameJa: "ソフトウェアエンジニア", fitScore: 90, coverage: 80 },
      { roleKey: "data-analyst", nameEn: "Data Analyst", nameZh: "数据分析师", nameJa: "データアナリスト", fitScore: 70, coverage: 64, gaps: [gap("logicalMathematical", "Logical-Math", 50), gap("linguistic", "Linguistic", 45)] },
    ],
  });

  const summary = buildFocusSummary([alex, bo], "data-analyst");
  assert.equal(summary.candidateCount, 2);
  assert.equal(summary.averageFit, 76);
  assert.equal(summary.bestFit, 82);
  assert.equal(summary.bestName, "Alex");
  assert.deepEqual(summary.commonGaps.map((g) => g.key), ["logicalMathematical", "linguistic"]);

  assert.equal(buildFocusSummary([alex, bo], null), null);
  assert.equal(buildFocusSummary([alex, bo], "product-manager"), null);
  assert.equal(buildFocusSummary([], "data-analyst"), null);
});

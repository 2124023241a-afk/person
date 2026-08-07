import { test } from "node:test";
import assert from "node:assert/strict";

const { buildBadges, FUN_FACTS } = await import("../src/lib/badges.ts");

test("badges: high objective scores earn focused titles", () => {
  const result = buildBadges({
    nBackScore: 86,
    processingSpeedScore: null,
    taskSwitchingScore: null,
    cognitiveLabScore: null,
    criticalThinkingScore: null,
    decisionScore: null,
    coreDone: 0,
  });
  assert.ok(result.badges.some((b) => b.key === "memory-craftsman"));
  assert.equal(result.main.key, "memory-craftsman");
});

test("badges: complete objective suite earns the all-rounder title", () => {
  const result = buildBadges({
    nBackScore: 70,
    processingSpeedScore: 72,
    taskSwitchingScore: 68,
    cognitiveLabScore: 71,
    criticalThinkingScore: 75,
    decisionScore: 66,
    coreDone: 4,
  });
  assert.ok(result.badges.some((b) => b.key === "cognition-allrounder"));
  assert.ok(result.badges.some((b) => b.key === "rising-star"));
});

test("badges: fun facts are complete and trilingual", () => {
  assert.ok(FUN_FACTS.length >= 5);
  for (const fact of FUN_FACTS) {
    assert.ok(fact.en.length > 0 && fact.zh.length > 0 && fact.ja.length > 0);
  }
});

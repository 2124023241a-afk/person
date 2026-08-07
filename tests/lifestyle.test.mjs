import test from "node:test";
import assert from "node:assert/strict";
import { computeLifestyleScores, normalizeLifestyleInputs } from "../src/lib/lifestyle-score.ts";

const ideal = {
  sleepHours: 8,
  sleepQuality: 5,
  sleepRegular: 5,
  exerciseDays: 5,
  moderateMinutes: 150,
  vigorousMinutes: 75,
  stepsPerDay: 10000,
  sedentaryHours: 6,
  stressDays: 2,
  recoveryQuality: 5,
  restBreaks: 4,
  energyAfterWork: 5,
  workHours: 40,
  screenHours: 6,
  pressureLevel: 3,
};

const poor = {
  sleepHours: 5,
  sleepQuality: 1,
  sleepRegular: 1,
  exerciseDays: 0,
  moderateMinutes: 0,
  vigorousMinutes: 0,
  stepsPerDay: 2000,
  sedentaryHours: 12,
  stressDays: 6,
  recoveryQuality: 1,
  restBreaks: 0,
  energyAfterWork: 1,
  workHours: 70,
  screenHours: 12,
  pressureLevel: 5,
};

test("lifestyle: ideal inputs produce high benchmarked scores", () => {
  const s = computeLifestyleScores(ideal);
  assert.equal(s.metMinutes, 1200);
  assert.ok(s.sleepScore >= 80, `sleep ${s.sleepScore}`);
  assert.ok(s.activityScore >= 85, `activity ${s.activityScore}`);
  assert.ok(s.recoveryScore >= 70, `recovery ${s.recoveryScore}`);
  assert.ok(s.energyIndex >= 80, `energy ${s.energyIndex}`);
});

test("lifestyle: poor inputs produce low scores and a lower energy index", () => {
  const good = computeLifestyleScores(ideal);
  const bad = computeLifestyleScores(poor);
  assert.ok(bad.sleepScore < 50, `sleep ${bad.sleepScore}`);
  assert.ok(bad.activityScore < 40, `activity ${bad.activityScore}`);
  assert.ok(bad.recoveryScore < 50, `recovery ${bad.recoveryScore}`);
  assert.ok(bad.loadScore < 50, `load ${bad.loadScore}`);
  assert.ok(bad.energyIndex < good.energyIndex, `${bad.energyIndex} < ${good.energyIndex}`);
});

test("lifestyle: normalize clamps invalid numeric inputs", () => {
  const inputs = normalizeLifestyleInputs({
    sleepHours: 30,
    moderateMinutes: -5,
    stepsPerDay: "abc",
    stressDays: 99,
  });
  assert.ok(inputs.sleepHours <= 16);
  assert.ok(inputs.moderateMinutes >= 0);
  assert.equal(inputs.stepsPerDay, 0);
  assert.ok(inputs.stressDays <= 7);
});

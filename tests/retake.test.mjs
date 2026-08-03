import test from "node:test";
import assert from "node:assert/strict";
import { getRetakeInfo } from "../src/lib/retake.ts";

test("retake: no previous attempt allows retake", () => {
  assert.deepEqual(getRetakeInfo(null, false, new Date("2026-08-03T00:00:00Z")), { allowed: true, retryAt: null, retryInDays: 0 });
});

test("retake: pro users bypass the cooldown", () => {
  const info = getRetakeInfo("2026-08-01T00:00:00Z", true, new Date("2026-08-03T00:00:00Z"));
  assert.equal(info.allowed, true);
});

test("retake: free users are blocked within the window", () => {
  const info = getRetakeInfo("2026-07-20T00:00:00Z", false, new Date("2026-08-03T00:00:00Z"));
  assert.equal(info.allowed, false);
  assert.equal(info.retryInDays, 16);
  assert.ok(info.retryAt);
});

test("retake: allowed after the window passes", () => {
  const info = getRetakeInfo("2026-07-20T00:00:00Z", false, new Date("2026-08-20T00:00:00Z"));
  assert.equal(info.allowed, true);
});

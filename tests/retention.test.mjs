import { test } from "node:test";
import assert from "node:assert/strict";

const { computeActivation7, computeCohortRetention } = await import("../src/lib/retention.ts");

test("retention: activation counts users who complete a core assessment within 7 days", () => {
  const users = [
    { id: "a", createdAt: "2026-01-01T00:00:00.000Z" },
    { id: "b", createdAt: "2026-01-01T00:00:00.000Z" },
    { id: "c", createdAt: "2026-01-01T00:00:00.000Z" },
  ];
  const firstAt = {
    a: "2026-01-06T00:00:00.000Z",
    b: "2026-01-20T00:00:00.000Z",
    c: "2026-01-03T00:00:00.000Z",
  };
  assert.equal(computeActivation7(users, firstAt), 2);
});

test("retention: cohorts keep weekly active counts", () => {
  const users = [
    { id: "a", createdAt: "2026-01-01T00:00:00.000Z" },
    { id: "b", createdAt: "2026-01-03T00:00:00.000Z" },
  ];
  const activities = [
    { userId: "a", day: "2026-01-01" },
    { userId: "a", day: "2026-01-10" },
    { userId: "b", day: "2026-01-02" },
  ];
  const rows = computeCohortRetention(users, activities, 3);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].signups, 2);
  assert.equal(rows[0].weeks[0], 2);
  assert.equal(rows[0].weeks[1], 1);
});

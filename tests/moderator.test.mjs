import test from "node:test";
import assert from "node:assert/strict";
import { isModeratorEmail } from "../src/lib/moderator.ts";

test("moderator: configured emails match case-insensitively", () => {
  assert.equal(isModeratorEmail("Mod@Example.com", "mod@example.com, other@example.com"), true);
  assert.equal(isModeratorEmail("other@example.com", "mod@example.com, other@example.com"), true);
  assert.equal(isModeratorEmail("nope@example.com", "mod@example.com, other@example.com"), false);
  assert.equal(isModeratorEmail("", "mod@example.com"), false);
  assert.equal(isModeratorEmail("mod@example.com", ""), false);
});

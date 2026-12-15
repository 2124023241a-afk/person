import test from "node:test";
import assert from "node:assert/strict";
import {
  cognitiveTakeEn,
  cognitiveTakeJa,
  cognitiveTakeZh,
} from "../src/lib/cognitive-take-strings.ts";

test("cognitive assessment UI copy is complete in Chinese, English, and Japanese", () => {
  const keys = Object.keys(cognitiveTakeZh).sort();
  assert.deepEqual(Object.keys(cognitiveTakeEn).sort(), keys);
  assert.deepEqual(Object.keys(cognitiveTakeJa).sort(), keys);
  for (const dictionary of [cognitiveTakeZh, cognitiveTakeEn, cognitiveTakeJa]) {
    for (const [key, value] of Object.entries(dictionary)) {
      assert.equal(typeof value, "string", key);
      assert.ok(value.trim().length > 0, key);
    }
  }
});

test("cognitive Japanese copy covers resume, retake, and failure states", () => {
  assert.match(cognitiveTakeJa.resumeTitle, /再開/);
  assert.match(cognitiveTakeJa.retakeBlocked, /無料/);
  assert.match(cognitiveTakeJa.submitFailed, /失敗/);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { coachLang } from "../src/lib/coach-lang.ts";

test("coachLang preserves en, ja, and defaults to zh", () => {
  assert.equal(coachLang("en"), "en");
  assert.equal(coachLang("ja"), "ja");
  assert.equal(coachLang("zh"), "zh");
  assert.equal(coachLang(undefined), "zh");
  assert.equal(coachLang("fr"), "zh");
});

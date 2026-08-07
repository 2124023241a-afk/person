import { test } from "node:test";
import assert from "node:assert/strict";
import { findMissingJapaneseStrings } from "../scripts/check-translations.mjs";

test("localization: every page without a ja dictionary has Japanese coverage", () => {
  const missing = findMissingJapaneseStrings();
  const flat = [...missing.values()].flat();
  assert.equal(missing.size, 0, "Missing Japanese strings: " + flat.slice(0, 12).join(" | "));
});

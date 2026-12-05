import test from "node:test";
import assert from "node:assert/strict";
import { parseTheme } from "../src/lib/theme-value.ts";

test("theme parser accepts only supported stored themes", () => {
  assert.equal(parseTheme("light"), "light");
  assert.equal(parseTheme("dark"), "dark");
  assert.equal(parseTheme("system"), null);
  assert.equal(parseTheme(null), null);
});

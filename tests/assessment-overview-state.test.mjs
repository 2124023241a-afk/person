import test from "node:test";
import assert from "node:assert/strict";
import { resolveOverviewResponse } from "../src/lib/assessment-overview-state.ts";

test("assessment overview distinguishes unauthorized, failure, and success", () => {
  assert.equal(resolveOverviewResponse(401, false), "redirect");
  assert.equal(resolveOverviewResponse(500, false), "retry");
  assert.equal(resolveOverviewResponse(200, true), "ready");
});

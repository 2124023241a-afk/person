import test from "node:test";
import assert from "node:assert/strict";
import { parseAnalyticsConsent } from "../src/lib/analytics-consent-value.ts";

test("analytics consent accepts serialized and legacy values", () => {
  assert.equal(parseAnalyticsConsent('"accepted"'), "accepted");
  assert.equal(parseAnalyticsConsent("accepted"), "accepted");
  assert.equal(parseAnalyticsConsent('"declined"'), "declined");
  assert.equal(parseAnalyticsConsent("declined"), "declined");
  assert.equal(parseAnalyticsConsent("unknown"), null);
  assert.equal(parseAnalyticsConsent(null), null);
});

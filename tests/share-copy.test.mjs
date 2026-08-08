import test from "node:test";
import assert from "node:assert/strict";
import { buildShareCopy } from "../src/lib/share-copy.ts";

test("share copy: combines headline, detail, invite url, and hashtags", () => {
  const text = buildShareCopy(
    {
      headline: "My top role match is Product Manager (82%)",
      detail: "Do you think this fits me?",
      inviteIntro: "Take it yourself: ",
      hashtags: "#MindQuest #CareerFit",
    },
    "https://mindquest.local/register?ref=ABC"
  );
  assert.match(text, /My top role match/);
  assert.match(text, /Do you think this fits me\?/);
  assert.match(text, /Take it yourself: https:\/\/mindquest\.local\/register\?ref=ABC/);
  assert.match(text, /#MindQuest #CareerFit/);
});

test("share copy: empty parts are skipped", () => {
  const text = buildShareCopy(
    { headline: "Result", detail: "", inviteIntro: "Try: ", hashtags: "" },
    "https://mindquest.local/register?ref=ABC"
  );
  assert.equal(text, "Result\n\nTry: https://mindquest.local/register?ref=ABC");
});

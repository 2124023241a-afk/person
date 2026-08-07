import { test } from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";
const { db } = await import("../src/lib/db.ts");

test("coach conversation: messages persist in chronological order", () => {
  const user = db.users.create({
    name: "Coach Test",
    email: "coach-test@example.com",
    password: "password123",
  });

  db.coachMessages.add(user.id, "user", "What should I do this week?", "en");
  db.coachMessages.add(user.id, "assistant", "Start with one small course section.", "en");
  db.coachMessages.add(user.id, "user", "How is my energy?", "en");

  const history = db.coachMessages.list(user.id, 20);
  assert.equal(history.length, 3);
  assert.equal(history[0].role, "user");
  assert.equal(history[1].role, "assistant");
  assert.equal(history[2].content, "How is my energy?");
});

test("coach conversation: Japanese language tag survives the round trip", () => {
  const user = db.users.create({
    name: "Coach Ja",
    email: "coach-ja@example.com",
    password: "password123",
  });
  db.coachMessages.add(user.id, "user", "今週は何をすべきですか？", "ja");
  db.coachMessages.add(user.id, "assistant", "まず一つのコースを続けましょう。", "ja");

  const history = db.coachMessages.list(user.id, 20);
  assert.equal(history.length, 2);
  assert.equal(history[0].lang, "ja");
  assert.equal(history[1].lang, "ja");
});

test("coach conversation: clear removes only that user's messages", () => {
  const first = db.users.create({
    name: "Coach A",
    email: "coach-a@example.com",
    password: "password123",
  });
  const second = db.users.create({
    name: "Coach B",
    email: "coach-b@example.com",
    password: "password123",
  });
  db.coachMessages.add(first.id, "user", "Question A", "zh");
  db.coachMessages.add(second.id, "user", "Question B", "zh");

  db.coachMessages.clear(first.id);
  assert.equal(db.coachMessages.list(first.id, 20).length, 0);
  assert.equal(db.coachMessages.list(second.id, 20).length, 1);
});

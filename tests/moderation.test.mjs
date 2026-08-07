import { test } from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";
const { db } = await import("../src/lib/db.ts");

function makeUser(index) {
  return db.users.create({
    name: `Mod Test ${index}`,
    email: `mod-test-${index}@example.com`,
    password: "password123",
  });
}

test("moderation: hide and restore append audit events", () => {
  const user = makeUser(1);
  const story = db.growthStories.create({ userId: user.id, title: "My story", content: "Content", tags: "growth" });

  db.growthStories.setHidden(story.id, true, "mod@example.com");
  db.growthStories.setHidden(story.id, false, "mod@example.com");

  const events = db.moderationEvents.listByStory(story.id);
  assert.equal(events.length, 2);
  assert.deepEqual(events.map((e) => e.action), ["restore", "hide"]);
  assert.equal(events[1].actor, "mod@example.com");
});

test("moderation: clearing reports logs a clear event", () => {
  const user = makeUser(2);
  const story = db.growthStories.create({ userId: user.id, title: "Reported", content: "Content", tags: "growth" });
  db.growthStories.report(story.id, user.id);

  const cleared = db.growthStories.resetReports(story.id, "admin@example.com");
  assert.equal(cleared.reported, 0);
  assert.equal(cleared.hidden, false);

  const events = db.moderationEvents.listByStory(story.id);
  assert.equal(events.length, 1);
  assert.equal(events[0].action, "clear");
  assert.equal(events[0].actor, "admin@example.com");
});

test("moderation: admin list carries last event and filtered counts", () => {
  const user = makeUser(3);
  const story = db.growthStories.create({ userId: user.id, title: "Hidden", content: "Content", tags: "growth" });
  db.growthStories.setHidden(story.id, true, "mod@example.com");

  const hidden = db.growthStories.adminList(50, 0, "hidden");
  const row = hidden.find((s) => s.id === story.id);
  assert.ok(row);
  assert.equal(row.eventCount, 1);
  assert.equal(row.lastEvent.action, "hide");

  const counts = db.growthStories.counts();
  assert.ok(counts.hidden >= 1);
  assert.ok(counts.all >= 3);
});

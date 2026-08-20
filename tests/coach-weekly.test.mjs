import test from "node:test";
import assert from "node:assert/strict";

process.env.DB_PATH = ":memory:";

const { db } = await import("../src/lib/db.ts");
const { weekStartKey, addDays } = await import("../src/lib/week.ts");
const { buildCoachWeeklyContent } = await import("../src/lib/coach-weekly.ts");

test("week helpers: Monday is the first day of the week", () => {
  const monday = new Date("2026-08-10T12:00:00+08:00");
  assert.equal(weekStartKey(monday), "2026-08-10");
  const wednesday = new Date("2026-08-12T12:00:00+08:00");
  assert.equal(weekStartKey(wednesday), "2026-08-10");
  const sunday = new Date("2026-08-16T12:00:00+08:00");
  assert.equal(weekStartKey(sunday), "2026-08-10");
  assert.equal(addDays("2026-08-10", 7), "2026-08-17");
});

test("coach weekly: content is trilingual and carries review memory", () => {
  const state = {
    nextAction: { titleEn: "Start the recommended course", titleZh: "开始推荐课程" },
    activeGoals: [{ title: "Build the dashboard" }],
    courseById: new Map([
      ["course-1", { id: "course-1", titleEn: "Focus Course", titleZh: "专注课程" }],
    ]),
    topCourse: { id: "course-1" },
  };
  const stats = {
    activeDays: 4,
    goalsDone: 1,
    coursesDone: 1,
    lessonsDone: 3,
    planDone: 2,
    planTotal: 12,
    completion: 4,
    streak: 5,
  };
  const content = buildCoachWeeklyContent(
    state,
    stats,
    { wentWell: "Shipped the dashboard", blockers: "", nextFocus: "Practice conflict resolution" },
    { blockers: "Busy week", nextFocus: "Finish the course" }
  );

  assert.match(content.summary.en, /4 day\(s\)/);
  assert.match(content.summary.en, /1 goal\(s\)/);
  assert.match(content.summary.zh, /4 天/);
  assert.match(content.summary.ja, /4日/);
  assert.match(content.focus.en, /Practice conflict resolution/);
  assert.match(content.focus.zh, /Practice conflict resolution/);
  assert.ok(content.momentum.en.includes("2/12"));
  assert.ok(content.blockers.en.includes("Busy week"));
  assert.ok(content.nextFocus.en.includes("Practice conflict resolution"));
});

test("coach weekly: reports upsert by week and keep history", () => {
  const user = db.users.create({
    name: "Weekly",
    email: "weekly@example.com",
    password: "password123",
  });
  const state = {
    nextAction: null,
    activeGoals: [],
    courseById: new Map(),
    topCourse: null,
  };
  const stats = {
    activeDays: 2,
    goalsDone: 0,
    coursesDone: 0,
    lessonsDone: 1,
    planDone: 0,
    planTotal: 10,
    completion: 1,
    streak: 2,
  };
  const first = buildCoachWeeklyContent(state, stats, null, null);
  const second = buildCoachWeeklyContent(
    state,
    { ...stats, activeDays: 5 },
    { wentWell: "", blockers: "", nextFocus: "Keep going" },
    null
  );

  const saved = db.coachWeeklyReports.upsert(user.id, "2026-08-10", first, stats);
  const updated = db.coachWeeklyReports.upsert(user.id, "2026-08-10", second, { ...stats, activeDays: 5 });
  assert.equal(saved.id, updated.id);
  assert.equal(updated.stats.activeDays, 5);
  assert.equal(db.coachWeeklyReports.list(user.id).length, 1);

  db.coachWeeklyReports.upsert(user.id, "2026-08-17", first, stats);
  const history = db.coachWeeklyReports.list(user.id);
  assert.equal(history.length, 2);
  assert.equal(history[0].weekStart, "2026-08-17");
  assert.equal(history[1].weekStart, "2026-08-10");
});

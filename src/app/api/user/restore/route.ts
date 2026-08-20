import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { isValidTargetDate } from "@/lib/growth";
import { coachLang } from "@/lib/coach-lang";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const limit = checkRateLimit("restore-user:" + session.id, 10, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many restore requests. Try again later." }, {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfter ?? 60) },
    });
  }
  const length = Number(req.headers.get("content-length") || 0);
  if (length > 2_000_000) return NextResponse.json({ error: "Backup file too large" }, { status: 413 });

  const body = await req.json().catch(() => null);
  const growth = body?.growth;
  if (!growth || typeof growth !== "object") {
    return NextResponse.json({ error: "Invalid backup file" }, { status: 400 });
  }

  const counts = { goals: 0, courses: 0, reviews: 0, activities: 0, stories: 0, coachMessages: 0, coachWeeklyReports: 0, reportUnlocks: 0 };

  for (const goal of Array.isArray(growth.goals) ? growth.goals.slice(0, 200) : []) {
    const title = typeof goal?.title === "string" ? goal.title.trim() : "";
    if (!title) continue;
    const targetDate = typeof goal?.targetDate === "string" && isValidTargetDate(goal.targetDate) ? goal.targetDate : null;
    db.growthGoals.create(session.id, title, targetDate);
    counts.goals += 1;
  }

  for (const item of Array.isArray(growth.courseProgress) ? growth.courseProgress.slice(0, 200) : []) {
    const courseId = typeof item?.courseId === "string" ? item.courseId : "";
    const status = ["saved", "in-progress", "done"].includes(item?.status) ? item.status : null;
    if (!courseId || !status) continue;
    db.courseProgress.upsert(session.id, courseId, status);
    counts.courses += 1;
  }

  for (const review of Array.isArray(growth.reviews) ? growth.reviews.slice(0, 100) : []) {
    const weekStart = typeof review?.weekStart === "string" ? review.weekStart : "";
    const wentWell = typeof review?.wentWell === "string" ? review.wentWell : "";
    const blockers = typeof review?.blockers === "string" ? review.blockers : "";
    const nextFocus = typeof review?.nextFocus === "string" ? review.nextFocus : "";
    if (!weekStart) continue;
    db.growthReviews.save(session.id, weekStart, wentWell, blockers, nextFocus);
    counts.reviews += 1;
  }

  for (const report of Array.isArray(growth.coachWeeklyReports) ? growth.coachWeeklyReports.slice(0, 200) : []) {
    const weekStart = typeof report?.weekStart === "string" && /^\d{4}-\d{2}-\d{2}$/.test(report.weekStart)
      ? report.weekStart
      : "";
    const content = report?.content;
    const stats = report?.stats;
    if (!weekStart || !content || !stats) continue;
    db.coachWeeklyReports.upsert(session.id, weekStart, content, stats);
    counts.coachWeeklyReports += 1;
  }

  for (const unlock of Array.isArray(growth.reportUnlocks) ? growth.reportUnlocks.slice(0, 100) : []) {
    const reportKey = typeof unlock?.reportKey === "string" ? unlock.reportKey : "";
    if (!reportKey) continue;
    db.reportUnlocks.unlock(session.id, reportKey, typeof unlock?.source === "string" ? unlock.source : "restore");
    counts.reportUnlocks += 1;
  }

  for (const activity of Array.isArray(growth.activity) ? growth.activity.slice(0, 400) : []) {
    const day = typeof activity?.day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(activity.day) ? activity.day : "";
    if (!day) continue;
    db.growthActivities.touch(session.id, new Date(`${day}T12:00:00`));
    counts.activities += 1;
  }

  for (const story of Array.isArray(growth.stories) ? growth.stories.slice(0, 100) : []) {
    const title = typeof story?.title === "string" ? story.title.trim() : "";
    const content = typeof story?.content === "string" ? story.content : "";
    if (!title || !content) continue;
    db.growthStories.create({
      userId: session.id,
      title,
      content,
      tags: typeof story?.tags === "string" ? story.tags : "",
      titleEn: typeof story?.titleEn === "string" ? story.titleEn : undefined,
      contentEn: typeof story?.contentEn === "string" ? story.contentEn : undefined,
      tagsEn: typeof story?.tagsEn === "string" ? story.tagsEn : undefined,
    });
    counts.stories += 1;
  }

  db.coachMessages.clear(session.id);
  for (const message of Array.isArray(growth.coachMessages) ? growth.coachMessages.slice(0, 500) : []) {
    const role = message?.role === "assistant" ? "assistant" : "user";
    const content = typeof message?.content === "string" ? message.content.trim().slice(0, 2000) : "";
    if (!content) continue;
    const lang = coachLang(message?.lang);
    db.coachMessages.add(session.id, role, content, lang);
    counts.coachMessages += 1;
  }

  return NextResponse.json({ ok: true, counts });
}

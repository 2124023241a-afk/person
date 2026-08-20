import { getSession } from "@/lib/auth";
import { userAssessments } from "@/lib/assessment-collection";
import { buildBadges } from "@/lib/badges";
import { db } from "@/lib/db";
import { computeStreak } from "@/lib/growth";
import { timelineLabel, type TimelineEvent } from "@/lib/timeline";
import { NextResponse } from "next/server";

function latestScore(records: Array<Record<string, unknown>>): number | undefined {
  const first = records[0];
  if (!first) return undefined;
  const value = first.score ?? first.overallScore ?? first.decisionIndex;
  return typeof value === "number" ? Math.round(value) : undefined;
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = userAssessments(session.id);
  const events: TimelineEvent[] = [];
  const byKey: Record<string, number | null> = {};

  for (const [key, records] of Object.entries(all)) {
    byKey[key] = latestScore(records as Array<Record<string, unknown>>) ?? null;
    for (const record of records) {
      const r = record as Record<string, unknown>;
      events.push({
        id: `assessment-${String(r.id)}`,
        type: "assessment",
        at: String(r.createdAt),
        titleEn: timelineLabel(key, "en"),
        titleZh: timelineLabel(key, "zh"),
        titleJa: timelineLabel(key, "ja"),
        score: latestScore([r]),
      });
    }
  }

  for (const goal of db.growthGoals.list(session.id)) {
    events.push({
      id: `goal-${goal.id}`,
      type: "goal",
      at: goal.completedAt || goal.createdAt,
      titleEn: goal.title,
      titleZh: goal.title,
      titleJa: goal.title,
    });
  }
  for (const course of db.courseProgress.list(session.id)) {
    if (course.status === "done") {
      events.push({
        id: `course-${course.id}`,
        type: "course",
        at: course.completedAt || course.updatedAt,
        titleEn: `Course done: ${course.courseId}`,
        titleZh: `完成课程：${course.courseId}`,
        titleJa: `コース完了：${course.courseId}`,
      });
    }
  }
  for (const review of db.growthReviews.list(session.id)) {
    events.push({
      id: `review-${review.id}`,
      type: "review",
      at: review.createdAt,
      titleEn: "Weekly review",
      titleZh: "完成周复盘",
      titleJa: "週次振り返り",
    });
  }
  for (const report of db.coachWeeklyReports.list(session.id)) {
    events.push({
      id: `coach-report-${report.id}`,
      type: "coach-report",
      at: report.updatedAt,
      titleEn: `Coach weekly report: ${report.weekStart}`,
      titleZh: `教练周报：${report.weekStart}`,
      titleJa: `コーチ週次レポート：${report.weekStart}`,
    });
  }
  for (const item of db.portfolio.list(session.id)) {
    events.push({
      id: `portfolio-${item.id}`,
      type: "portfolio",
      at: item.createdAt,
      titleEn: `Portfolio: ${item.title}`,
      titleZh: `作品集：${item.title}`,
      titleJa: `ポートフォリオ：${item.title}`,
    });
  }
  const share = db.shareProfiles.findByUser(session.id);
  if (share) {
    events.push({
      id: `share-${share.id}`,
      type: "share",
      at: share.createdAt,
      titleEn: "Enterprise share link created",
      titleZh: "创建企业分享链接",
      titleJa: "企業共有リンクを作成",
    });
  }

  events.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  const courseProgress = db.courseProgress.list(session.id);
  const lessons = db.courseLessonProgress.listAll(session.id);
  const reviews = db.growthReviews.list(session.id);
  const portfolio = db.portfolio.list(session.id);
  const activityDays = db.growthActivities.days(session.id);
  const user = db.users.findById(session.id);
  const badges = buildBadges({
    nBackScore: byKey.nBack,
    processingSpeedScore: byKey.processingSpeed,
    taskSwitchingScore: byKey.taskSwitching,
    cognitiveLabScore: byKey.cognitiveLab,
    criticalThinkingScore: byKey.criticalThinking,
    decisionScore: byKey.decision,
    coreDone: ["bigFive", "multipleIntelligence", "cognitive", "values", "eq", "capability"].filter((k) => (all[k] as unknown[]).length > 0).length,
  });

  return NextResponse.json({
    events,
    stats: {
      assessments: Object.values(all).reduce((sum, records) => sum + (records as unknown[]).length, 0),
      goals: db.growthGoals.list(session.id).length,
      coursesDone: courseProgress.filter((p) => p.status === "done").length,
      lessonsDone: lessons.filter((l) => l.completed).length,
      reviews: reviews.length,
      portfolio: portfolio.length,
      streak: computeStreak(activityDays),
    },
    mainBadge: badges.main,
    norms: {
      optIn: Boolean(user?.normsOptIn),
      contributors: db.users.countNormsOptIn(),
    },
  });
}

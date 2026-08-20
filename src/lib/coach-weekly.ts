import type {
  CoachWeeklyReportContent,
  CoachWeeklyReportRecord,
  CoachWeeklyReportStats,
  LocalizedText,
} from "./db.ts";
import { db } from "./db.ts";
import { loadCoachState, type CoachState } from "./coach-state.ts";
import { COURSE_TITLE_JA } from "./courses-ja.ts";
import { addDays, weekStartKey } from "./week.ts";

function text(en: string, zh: string, ja: string): LocalizedText {
  return { en, zh, ja };
}

function isInPeriod(at: string | null, start: string, end: string): boolean {
  return Boolean(at && at >= start && at < end);
}

function courseTitle(courseId: string, state: CoachState): { en: string; zh: string; ja: string } {
  const course = state.courseById.get(courseId);
  if (!course) return { en: courseId, zh: courseId, ja: courseId };
  return {
    en: course.titleEn,
    zh: course.titleZh,
    ja: COURSE_TITLE_JA[course.id] || course.titleEn,
  };
}

function planTitle(state: CoachState): { en: string; zh: string; ja: string } {
  if (state.nextAction) {
    return {
      en: state.nextAction.titleEn,
      zh: state.nextAction.titleZh,
      ja: state.nextAction.titleEn,
    };
  }
  if (state.activeGoals[0]) {
    return { en: state.activeGoals[0].title, zh: state.activeGoals[0].title, ja: state.activeGoals[0].title };
  }
  if (state.topCourse) {
    return courseTitle(state.topCourse.id, state);
  }
  return {
    en: "Start with one small growth action.",
    zh: "从一个小而稳的成长动作开始。",
    ja: "小さな成長アクションから始めましょう。",
  };
}

export function collectCoachWeeklyStats(
  userId: string,
  weekStart: string,
  state: CoachState
): CoachWeeklyReportStats {
  const weekEnd = addDays(weekStart, 7);
  const activities = db.growthActivities.list(userId);
  const activeDays = new Set(
    activities
      .filter((item) => item.day >= weekStart && item.day < weekEnd)
      .map((item) => item.day)
  ).size;
  const goals = db.growthGoals.list(userId);
  const goalsDone = goals.filter(
    (goal) => goal.status === "done" && isInPeriod(goal.completedAt, weekStart, weekEnd)
  ).length;
  const courses = db.courseProgress.list(userId);
  const coursesDone = courses.filter(
    (course) => course.status === "done" && isInPeriod(course.completedAt, weekStart, weekEnd)
  ).length;
  const lessons = db.courseLessonProgress.listAll(userId);
  const lessonsDone = lessons.filter(
    (lesson) => lesson.completed && isInPeriod(lesson.completedAt, weekStart, weekEnd)
  ).length;
  const planActions = db.planActions.list(userId);

  return {
    activeDays,
    goalsDone,
    coursesDone,
    lessonsDone,
    planDone: planActions.filter((item) => item.done).length,
    planTotal: state.plan.phases.reduce((sum, phase) => sum + phase.actions.length, 0),
    completion: state.report.completion,
    streak: state.streak,
  };
}

export function buildCoachWeeklyContent(
  state: CoachState,
  stats: CoachWeeklyReportStats,
  currentReview: { wentWell: string; blockers: string; nextFocus: string } | null,
  previousReview: { blockers: string; nextFocus: string } | null
): CoachWeeklyReportContent {
  const goalTitle = state.activeGoals[0]?.title;
  const chosenFocus = planTitle(state);
  const blocker = currentReview?.blockers || previousReview?.blockers || "";
  const nextFocus = currentReview?.nextFocus
    ? {
        en: currentReview.nextFocus,
        zh: currentReview.nextFocus,
        ja: currentReview.nextFocus,
      }
    : chosenFocus;

  return {
    summary: text(
      `You were active on ${stats.activeDays} day(s) this week, completed ${stats.goalsDone} goal(s), ${stats.lessonsDone} lesson(s), and ${stats.coursesDone} course(s). Your profile is ${stats.completion}/6 with a ${stats.streak}-day streak.`,
      `本周活跃 ${stats.activeDays} 天，完成 ${stats.goalsDone} 个目标、${stats.lessonsDone} 节课和 ${stats.coursesDone} 门课程。测评档案 ${stats.completion}/6，连续成长 ${stats.streak} 天。`,
      `今週は${stats.activeDays}日アクティブ、目標${stats.goalsDone}件・レッスン${stats.lessonsDone}件・コース${stats.coursesDone}件を完了しました。プロフィールは${stats.completion}/6、連続記録${stats.streak}日です。`
    ),
    momentum: text(
      `Plan progress is ${stats.planDone}/${stats.planTotal} and your streak is ${stats.streak} day(s). ${stats.coursesDone > 0 ? "Completed courses moved your plan forward." : "Keep one small action consistent this week."}`,
      `计划进度 ${stats.planDone}/${stats.planTotal}，连续记录 ${stats.streak} 天。${stats.coursesDone > 0 ? "完成的课程让计划向前推进了。" : "本周保持一个稳定的微小行动即可。"}`,
      `プラン進捗は${stats.planDone}/${stats.planTotal}、連続記録は${stats.streak}日です。${stats.coursesDone > 0 ? "完了したコースがプランを前進させました。" : "今週は小さな行動を1つ続けましょう。"}`
    ),
    focus: text(
      `${currentReview?.nextFocus || goalTitle ? (currentReview?.nextFocus || goalTitle) + ". " : ""}${chosenFocus.en}`,
      `${currentReview?.nextFocus || goalTitle ? (currentReview?.nextFocus || goalTitle) + "。" : ""}${chosenFocus.zh}`,
      `${currentReview?.nextFocus || goalTitle ? (currentReview?.nextFocus || goalTitle) + "。" : ""}${chosenFocus.ja}`
    ),
    blockers: text(
      blocker || "No blockers recorded. Keep the current rhythm and protect one recovery slot.",
      blocker || "本周没有记录卡点。保持当前节奏，并预留一段恢复时间。",
      blocker || "今週のブロッカーは記録されていません。現在のリズムを保ち、回復の時間を1つ確保しましょう。"
    ),
    nextFocus: text(
      nextFocus.en,
      nextFocus.zh,
      nextFocus.ja
    ),
  };
}

export function buildCoachWeeklyReport(userId: string): {
  weekStart: string;
  current: CoachWeeklyReportRecord;
  history: CoachWeeklyReportRecord[];
} {
  const weekStart = weekStartKey();
  const state = loadCoachState(userId, "weekly report", "zh");
  const stats = collectCoachWeeklyStats(userId, weekStart, state);
  const reviews = db.growthReviews.list(userId);
  const currentReview = reviews.find((review) => review.weekStart === weekStart) || null;
  const previousReview = reviews.find((review) => review.weekStart < weekStart) || null;
  const content = buildCoachWeeklyContent(
    state,
    stats,
    currentReview,
    previousReview
  );
  const current = db.coachWeeklyReports.upsert(userId, weekStart, content, stats);
  return {
    weekStart,
    current,
    history: db.coachWeeklyReports.list(userId, 12),
  };
}

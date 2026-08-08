import { useEffect, useRef } from "react";
import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import { growthEn, growthZh } from "@/lib/growth-strings";
import type {
  CoachMessage,
  CoachSuggestion,
  CourseStatus,
  Goal,
  NextLesson,
} from "@/lib/growth-types";
import type { CourseRecommendation } from "@/lib/courses";
import type { JobFitReport } from "@/lib/job-fit";
import { COURSE_TITLE_JA } from "@/lib/courses-ja";
import { getResilienceGrowth } from "@/lib/resilience-report";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  GraduationCap,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

export interface GrowthOverviewProps {
  job: JobFitReport & { courses: CourseRecommendation[] };
  progress: Record<string, CourseStatus>;
  goals: Goal[];
  streak: number;
  storiesCount: number;
  resilienceScores: Record<string, number> | null;
  nextLessons: NextLesson[];
  coachHistory: CoachMessage[];
  coachSuggestions: CoachSuggestion[];
  coachQuestion: string;
  coachBusy: boolean;
  setCoachQuestion: (value: string) => void;
  askCoach: (question: string) => void;
  clearCoach: () => void;
}

export default function GrowthOverview(props: GrowthOverviewProps) {
  const {
    job,
    progress,
    goals,
    streak,
    storiesCount,
    resilienceScores,
    nextLessons,
    coachHistory,
    coachSuggestions,
    coachQuestion,
    coachBusy,
    setCoachQuestion,
    askCoach,
    clearCoach,
  } = props;
  const t = useI18n(growthZh, growthEn);
  const { lang } = useLang();
  const zhMode = t === growthZh;
  const coachEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    coachEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [coachHistory]);

  const statusCount = (s: CourseStatus) => Object.values(progress).filter((v) => v === s).length;
  const courseStatus = (id: string): CourseStatus => progress[id] || "saved";
  const activeGoals = goals.filter((g) => g.status === "active");
  const doneGoals = goals.filter((g) => g.status === "done");
  const savedCourses = job.courses.filter((c) => courseStatus(c.id) === "saved");
  const inProgressCourse = job.courses.find((c) => courseStatus(c.id) === "in-progress");
  const doneCourses = job.courses.filter((c) => courseStatus(c.id) === "done");
  const nextLessonItem = nextLessons[0] || null;
  const nextLessonCourse = nextLessonItem ? job.courses.find((c) => c.id === nextLessonItem.courseId) : null;
  const focusText = activeGoals.length > 0
    ? t.coachGoalActive.replace("{n}", String(activeGoals.length))
    : doneGoals.length > 0
      ? t.coachGoalDone
      : t.coachGoalEmpty;
  const stepText = inProgressCourse
    ? t.coachCourseInProgress.replace("{title}", lang === "ja" ? (COURSE_TITLE_JA[inProgressCourse.id] || inProgressCourse.titleEn) : zhMode ? inProgressCourse.titleZh : inProgressCourse.titleEn)
    : savedCourses[0]
      ? t.coachCourseSaved.replace("{title}", lang === "ja" ? (COURSE_TITLE_JA[savedCourses[0].id] || savedCourses[0].titleEn) : zhMode ? savedCourses[0].titleZh : savedCourses[0].titleEn)
      : doneCourses.length > 0
        ? t.coachCourseAllDone
        : t.coachCourseNone;
  const momentumText = streak === 0
    ? t.coachStreakStart
    : streak >= 3
      ? t.coachStreakStrong.replace("{n}", String(streak))
      : t.coachStreakAlive.replace("{n}", String(streak));
  const topStrength = job.profileStrengths[0] || null;
  const topGap = job.profileGaps[0] || null;
  const directionText = job.topRole ? (zhMode ? job.topRole.role.directionsZh[0] : job.topRole.role.directionsEn[0]) : "";
  const resilienceGrowth = resilienceScores ? (getResilienceGrowth(resilienceScores, 1)[0] || null) : null;
  const insightText = topStrength || topGap
    ? [
        topStrength ? (zhMode ? `${t.coachStrengthLabel}：${topStrength.labelZh}` : `${t.coachStrengthLabel}: ${topStrength.labelEn}`) : null,
        topGap ? (zhMode ? `${t.coachGapLabel}：${topGap.labelZh}` : `${t.coachGapLabel}: ${topGap.labelEn}`) : null,
      ].filter(Boolean).join(" · ")
    : t.coachInsightEmpty;

  return (
    <>
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center"><TrendingUp className="w-4 h-4" /></div>
        <h1 className="text-[26px] font-semibold tracking-tight leading-tight">{t.title}</h1>
      </div>
      <p className="text-sm text-slate-400 mt-1 mb-10 leading-relaxed">{t.subtitle}</p>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 mb-10">
        <span className="inline-flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-orange-400" /><span className="text-slate-200 font-semibold">{streak}{t.streakDays}</span>{t.statsStreak}</span>
        <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /><span className="text-slate-200 font-semibold">{job.completion}/6</span>{t.statsAssessments}</span>
        <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-amber-400" /><span className="text-slate-200 font-semibold">{statusCount("in-progress")}</span>{t.statsLearning}</span>
        <span className="inline-flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5 text-cyan-400" /><span className="text-slate-200 font-semibold">{statusCount("done")}</span>{t.statsDone}</span>
        <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-pink-400" /><span className="text-slate-200 font-semibold">{storiesCount}</span>{t.statsStories}</span>
      </div>

      {nextLessonItem && (
        <section className="mb-6 rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] text-indigo-400 mb-1">{t.todayLearning}</p>
              <p className="text-sm font-semibold text-slate-100 break-words">{nextLessonCourse ? (lang === "ja" ? (COURSE_TITLE_JA[nextLessonCourse.id] || nextLessonCourse.titleEn) : zhMode ? nextLessonCourse.titleZh : nextLessonCourse.titleEn) : ""}</p>
              <p className="text-xs text-slate-400 mt-1 break-words">{zhMode ? nextLessonItem.titleZh : nextLessonItem.titleEn}</p>
              <p className="text-[10px] text-slate-500 mt-1">{t.todayLearningDesc}</p>
            </div>
            <Link href={`/growth/courses/${nextLessonItem.courseId}`} className="mq-primary-btn px-4 py-2">
              {t.continueCourse}<ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      )}

      <section className="mq-surface rounded-xl p-6 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-semibold">{t.coachTitle}</h2>
          <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 whitespace-nowrap">{streak}{t.streakDays}</span>
        </div>
        <p className="text-xs text-slate-500 mb-4">{t.coachDesc}</p>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 text-xs">
            <span className="w-20 shrink-0 text-slate-500">{t.coachFocus}</span>
            <p className="text-slate-300 leading-relaxed">{focusText}</p>
          </li>
          <li className="flex items-start gap-3 text-xs">
            <span className="w-20 shrink-0 text-slate-500">{t.coachStep}</span>
            <p className="text-slate-300 leading-relaxed">{stepText}</p>
          </li>
          <li className="flex items-start gap-3 text-xs">
            <span className="w-20 shrink-0 text-slate-500">{t.coachInsight}</span>
            <p className="text-slate-300 leading-relaxed">{insightText}</p>
          </li>
          <li className="flex items-start gap-3 text-xs">
            <span className="w-20 shrink-0 text-slate-500">{t.coachMomentum}</span>
            <p className="text-slate-300 leading-relaxed">{momentumText}</p>
          </li>
          {resilienceGrowth && (
            <li className="flex items-start gap-3 text-xs">
              <span className="w-20 shrink-0 text-slate-500">{t.coachResilienceTitle}</span>
              <p className="text-slate-300 leading-relaxed">{zhMode ? resilienceGrowth.titleZh : resilienceGrowth.titleEn}：{(zhMode ? resilienceGrowth.actionsZh : resilienceGrowth.actionsEn)[0]}</p>
            </li>
          )}
        </ul>
        <Link href="/report/talent" className="mt-4 inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          <Compass className="w-3.5 h-3.5" />{t.coachDirection}：{directionText || t.coachDirectionEmpty}
        </Link>
      </section>

      <section className="mq-surface rounded-xl p-6 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-semibold">{t.askTitle}</h2>
          {coachHistory.length > 0 && (
            <button onClick={clearCoach} disabled={coachBusy} className="ml-auto inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 disabled:opacity-40 transition-colors">
              <RotateCcw className="w-3 h-3" />{t.clearChat}
            </button>
          )}
        </div>
        <p className="text-xs text-slate-500 mb-4">{t.askDesc}</p>
        <div className="flex flex-wrap gap-2">
          <input
            value={coachQuestion}
            onChange={(e) => setCoachQuestion(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); askCoach(coachQuestion); } }}
            placeholder={t.askPlaceholder}
            className="mq-input flex-1 min-w-[220px]"
          />
          <button onClick={() => askCoach(coachQuestion)} disabled={coachBusy || !coachQuestion.trim()} className="mq-primary-btn px-4 py-2 disabled:opacity-50">
            {coachBusy ? t.askBusy : t.askButton}
          </button>
        </div>
        {coachHistory.length > 0 && (
          <div className="mt-4">
            <p className="text-[10px] text-slate-500 mb-2">{t.conversationTitle}</p>
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {coachHistory.map((m) => (
                <div key={m.id} className={"rounded-xl border p-3 " + (m.role === "user" ? "border-white/10 bg-white/[0.03]" : "border-indigo-500/20 bg-indigo-500/5")}>
                  <p className={"text-[10px] mb-1.5 " + (m.role === "user" ? "text-slate-500" : "text-indigo-400")}>{m.role === "user" ? t.you : t.coachTitle}</p>
                  <p className="text-xs text-slate-300 leading-relaxed break-words whitespace-pre-wrap">{m.content}</p>
                </div>
              ))}
              <div ref={coachEndRef} />
            </div>
          </div>
        )}
        {coachSuggestions.length > 0 && (
          <div className="mt-4">
            <p className="text-[10px] text-slate-500 mb-2">{t.askHint}</p>
            <div className="flex flex-wrap gap-2">
              {coachSuggestions.map((s) => {
                const label = lang === "ja" ? s.ja : zhMode ? s.zh : s.en;
                return (
                  <button key={label} onClick={() => { setCoachQuestion(label); askCoach(label); }} className="text-[10px] px-2.5 py-1.5 rounded-md bg-navy-950/70 text-slate-400 border border-navy-700/60 hover:text-indigo-300 hover:border-indigo-500/40 transition-colors">
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

import { type Dispatch, type SetStateAction } from "react";
import { useI18n, useLang } from "@/lib/i18n";
import { growthEn, growthZh } from "@/lib/growth-strings";
import type { CourseStatus, Goal, ReviewRecord } from "@/lib/growth-types";
import type { CourseRecommendation } from "@/lib/courses";
import type { JobFitReport } from "@/lib/job-fit";
import { COURSE_TITLE_JA } from "@/lib/courses-ja";
import { getResilienceGrowth } from "@/lib/resilience-report";
import {
  CalendarDays,
  CheckCircle2,
  Plus,
  RotateCcw,
  Target,
  Trash2,
} from "lucide-react";

export interface GrowthRoutinesProps {
  job: JobFitReport & { courses: CourseRecommendation[] };
  goals: Goal[];
  progress: Record<string, CourseStatus>;
  streak: number;
  reviews: ReviewRecord[];
  reviewOpen: boolean;
  reviewWentWell: string;
  reviewBlockers: string;
  reviewNextFocus: string;
  reviewMsg: string;
  reviewBusy: boolean;
  now: number;
  resilienceScores: Record<string, number> | null;
  goalTitle: string;
  goalTarget: string;
  goalMsg: string;
  goalSubmitting: boolean;
  setReviewOpen: Dispatch<SetStateAction<boolean>>;
  setReviewWentWell: (value: string) => void;
  setReviewBlockers: (value: string) => void;
  setReviewNextFocus: (value: string) => void;
  saveReview: () => void;
  createGoal: () => void;
  setGoalStatus: (id: string, status: "active" | "done") => void;
  removeGoal: (id: string) => void;
  setGoalTitle: (value: string) => void;
  setGoalTarget: (value: string) => void;
}

export default function GrowthRoutines(props: GrowthRoutinesProps) {
  const {
    job,
    goals,
    progress,
    reviews,
    reviewOpen,
    reviewWentWell,
    reviewBlockers,
    reviewNextFocus,
    reviewMsg,
    reviewBusy,
    now,
    resilienceScores,
    goalTitle,
    goalTarget,
    goalMsg,
    goalSubmitting,
    setReviewOpen,
    setReviewWentWell,
    setReviewBlockers,
    setReviewNextFocus,
    saveReview,
    createGoal,
    setGoalStatus,
    removeGoal,
    setGoalTitle,
    setGoalTarget,
  } = props;
  const t = useI18n(growthZh, growthEn);
  const { lang } = useLang();
  const zhMode = t === growthZh;
  const courseStatus = (id: string): CourseStatus => progress[id] || "saved";
  const activeGoals = goals.filter((g) => g.status === "active");
  const lastReview = reviews[0] || null;
  const reviewDays = lastReview && now ? Math.max(0, Math.floor((now - new Date(lastReview.createdAt).getTime()) / 86400000)) : -1;
  const reviewDue = reviewDays < 0 || reviewDays >= 7;
  const inProgressCourse = job.courses.find((c) => courseStatus(c.id) === "in-progress");
  const savedCourses = job.courses.filter((c) => courseStatus(c.id) === "saved");
  const topStrength = job.profileStrengths[0] || null;
  const topGap = job.profileGaps[0] || null;
  const resilienceGrowth = resilienceScores ? (getResilienceGrowth(resilienceScores, 1)[0] || null) : null;
  const sprintTasks = [
    resilienceGrowth ? (zhMode ? resilienceGrowth.actionsZh[0] : resilienceGrowth.actionsEn[0]) : (zhMode ? "完成一次 25 分钟专注练习" : "Complete one 25-minute focused practice block."),
    activeGoals[0] ? (zhMode ? `为「${activeGoals[0].title}」设定本周唯一里程碑` : `Set the one milestone for "${activeGoals[0].title}" this week`) : (zhMode ? "写下本周一个能在一周内完成的小目标" : "Write one small goal you can finish within a week."),
    inProgressCourse ? (lang === "ja" ? `「${COURSE_TITLE_JA[inProgressCourse.id] || inProgressCourse.titleEn}」の1セクションを完了` : zhMode ? `完成「${inProgressCourse.titleZh}」的一小节` : `Finish one section of ${inProgressCourse.titleEn}`) : savedCourses[0] ? (lang === "ja" ? `「${COURSE_TITLE_JA[savedCourses[0].id] || savedCourses[0].titleEn}」の最初のセクションを開始` : zhMode ? `开始「${savedCourses[0].titleZh}」第一小节` : `Start the first section of ${savedCourses[0].titleEn}`) : (zhMode ? "从推荐课程中保存一门，并完成第一小节" : "Save a recommended course and finish its first section."),
    topStrength ? (zhMode ? `用「${topStrength.labelZh}」处理本周最重要的一件事` : `Use ${topStrength.labelEn} for one important task this week`) : (zhMode ? "完成一门测评，补全你的档案" : "Complete one assessment to fill in your profile."),
    topGap ? (zhMode ? `针对「${topGap.labelZh}」做 20 分钟刻意练习` : `Do 20 minutes of deliberate practice on ${topGap.labelEn}`) : (zhMode ? "选一个弱项做 20 分钟刻意练习" : "Pick one weaker area and practice it for 20 minutes."),
    zhMode ? "写下本周进展与卡点，更新成长记录" : "Write down this week's progress and blockers, then update your growth log.",
    zhMode ? "安排恢复时间，并为下周设定一个优先目标" : "Plan recovery and set one priority goal for next week.",
  ];

  return (
    <>
      {reviewDue && (
        <section className="mb-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-emerald-400 mb-1">{t.reviewDueTitle}</h2>
              <p className="text-xs text-slate-400">{lastReview ? t.reviewDueDesc.replace("{d}", new Date(lastReview.createdAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")).replace("{n}", String(reviewDays)) : t.reviewDesc}</p>
            </div>
            <button onClick={() => setReviewOpen(true)} className="mq-green-btn px-4 py-2">
              {t.reviewDueNow}
            </button>
          </div>
        </section>
      )}

      <section className="bg-navy-900/80 border border-emerald-500/20 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <CalendarDays className="w-4 h-4 text-emerald-400" />
          <h2 className="text-sm font-semibold">{t.reviewTitle}</h2>
          <button onClick={() => setReviewOpen((v) => !v)} className="ml-auto inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">
            {reviewOpen ? t.reviewClose : t.reviewToggle}
          </button>
        </div>
        <p className="text-xs text-slate-500 mb-5">{t.reviewDesc}</p>
        {reviewOpen && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <label className="block">
              <span className="block text-xs text-slate-400 mb-1.5">{t.reviewWentWell}</span>
              <textarea value={reviewWentWell} onChange={(e) => setReviewWentWell(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none" />
            </label>
            <label className="block">
              <span className="block text-xs text-slate-400 mb-1.5">{t.reviewBlockers}</span>
              <textarea value={reviewBlockers} onChange={(e) => setReviewBlockers(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none" />
            </label>
            <label className="block">
              <span className="block text-xs text-slate-400 mb-1.5">{t.reviewNextFocus}</span>
              <textarea value={reviewNextFocus} onChange={(e) => setReviewNextFocus(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none" />
            </label>
          </div>
        )}
        {reviewOpen && (
          <button onClick={saveReview} disabled={reviewBusy} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-400 disabled:opacity-50 transition-colors">
            <CheckCircle2 className="w-4 h-4" />{t.reviewSave}
          </button>
        )}
        {reviewMsg && <p className="text-xs text-emerald-400 mt-3">{reviewMsg}</p>}
        {reviews.length > 0 && (
          <details className="mt-5">
            <summary className="cursor-pointer text-xs text-slate-400 hover:text-slate-200 transition-colors">{t.reviewHistory} ({reviews.length})</summary>
            <div className="mt-3 space-y-3">
              {reviews.map((r) => (
                <div key={r.id} className="rounded-xl border border-navy-800/50 bg-navy-950/50 p-4 text-xs text-slate-300 space-y-1">
                  <p className="text-[10px] text-slate-500">{r.weekStart}</p>
                  {r.wentWell && <p><span className="text-emerald-400">{t.reviewWentWell}: </span>{r.wentWell}</p>}
                  {r.blockers && <p><span className="text-amber-400">{t.reviewBlockers}: </span>{r.blockers}</p>}
                  {r.nextFocus && <p><span className="text-cyan-400">{t.reviewNextFocus}: </span>{r.nextFocus}</p>}
                </div>
              ))}
            </div>
          </details>
        )}
      </section>

      <section className="bg-navy-900/80 border border-cyan-500/20 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <CalendarDays className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold">{t.sprintTitle}</h2>
        </div>
        <p className="text-xs text-slate-500 mb-5">{t.sprintDesc}</p>
        <ol className="space-y-1.5">
          {sprintTasks.map((task, i) => (
            <li key={i} className="flex items-baseline gap-3 text-xs">
              <span className="w-7 shrink-0 text-cyan-400 font-mono">{i + 1}</span>
              <p className="text-slate-300 leading-relaxed">{t.sprintDay.replace("{n}", String(i + 1))} · {task}</p>
            </li>
          ))}
        </ol>
        <p className="text-[10px] text-slate-600 mt-4">{t.sprintTip}</p>
      </section>

      <section className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Target className="w-4 h-4 text-emerald-400" />
          <h2 className="text-sm font-semibold">{t.goalsTitle}</h2>
          {activeGoals.length > 0 && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 whitespace-nowrap">{t.goalActive} {activeGoals.length}</span>}
        </div>
        <p className="text-xs text-slate-500 mb-5">{t.goalsDesc}</p>
        <form onSubmit={(e) => { e.preventDefault(); createGoal(); }} className="flex flex-wrap items-center gap-2 mb-5">
          <input value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} placeholder={t.goalTitlePlaceholder} aria-label={t.goalTitlePlaceholder} maxLength={120} className="flex-1 min-w-[200px] px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-emerald-500 transition-colors" />
          <input type="date" value={goalTarget} onChange={(e) => setGoalTarget(e.target.value)} aria-label={t.goalTargetLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500 transition-colors [color-scheme:dark]" />
          <button type="submit" disabled={goalSubmitting} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 disabled:opacity-50 transition-colors">
            <Plus className="w-3.5 h-3.5" />{t.goalAdd}
          </button>
          {goalMsg && <p className="w-full text-[10px] text-slate-400">{goalMsg}</p>}
        </form>
        <div className="space-y-3">
          {goals.length === 0 ? (
            <div className="rounded-xl border border-dashed border-navy-700/60 bg-navy-900/40 p-5 text-center">
              <p className="text-xs text-slate-500">{t.goalsEmpty}</p>
            </div>
          ) : goals.map((g) => {
            const isDone = g.status === "done";
            return (
              <div key={g.id} className={"flex items-start justify-between gap-3 p-3 rounded-xl border transition-colors " + (isDone ? "border-emerald-500/20 bg-emerald-500/5" : "border-navy-800/50 bg-navy-900/80")}>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className={"text-sm font-medium break-words " + (isDone ? "text-slate-500 line-through" : "text-slate-200")}>{g.title}</p>
                    <span className={"text-[10px] px-2 py-0.5 rounded-full border " + (isDone ? "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" : "text-amber-400 border-amber-500/25 bg-amber-500/10")}>{isDone ? t.goalDone : t.goalActive}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[10px] text-slate-500">
                    {g.targetDate && <span className="inline-flex items-center gap-1"><CalendarDays className="w-3 h-3" />{g.targetDate}</span>}
                    {g.completedAt && <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400" />{t.completedOn} {new Date(g.completedAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")}</span>}
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button onClick={() => setGoalStatus(g.id, isDone ? "active" : "done")} title={isDone ? t.goalReopen : t.goalComplete} className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-navy-700/60 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors">
                    {isDone ? <RotateCcw className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                  <button onClick={() => removeGoal(g.id)} title={t.goalDelete} className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-navy-700/60 text-slate-500 hover:text-red-400 hover:border-red-500/40 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

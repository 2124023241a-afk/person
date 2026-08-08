"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import { useI18n, useLang } from "@/lib/i18n";
import type { CourseLesson, CourseUnit } from "@/lib/course-content";
import { showToast } from "@/lib/toast";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";

interface LessonData {
  course: {
    id: string;
    titleEn: string;
    titleZh: string;
  };
  content: {
    units: CourseUnit[];
    lessons: CourseLesson[];
  };
  completedLessons: string[];
  lessonNotes: Record<string, string>;
  courseXp: number;
  baselineRating: number | null;
  outcomeRating: number | null;
  ratingUpdatedAt: string | null;
}

const zh = {
  back: "返回",
  loadError: "无法加载课程",
  retry: "重试",
  objectives: "学习目标",
  content: "课程内容",
  example: "示例",
  practice: "练习",
  quiz: "自检",
  steps: "步骤 {n}/5",
  minutes: "{n} 分钟",
  xp: "+{n} XP",
  complete: "标记完成",
  completed: "已完成",
  nextLesson: "下一课",
  prev: "上一步",
  next: "下一步",
  locked: "Pro 课时",
  lockedDesc: "免费用户可试看第一课；升级 Pro 解锁全部课时与学习进度。",
  upgrade: "升级 Pro",
  notesTitle: "我的笔记",
  notesPlaceholder: "写下这课的关键点和你的想法…",
  saveNotes: "保存笔记",
  notesSaved: "笔记已保存",
  check: "确认答案",
  correct: "回答正确",
  wrong: "再想想，答案见下方解释",
  again: "重新作答",
  courseDone: "课程全部完成",
  expertTip: "专家提示",
  baselineTitle: "课程起点自评",
  baselineDesc: "在开始前，给这门课对应的能力打一个 1-5 分，结束时你会再次对比。",
  outcomeTitle: "课程成果自评",
  outcomeDesc: "课程已全部完成。回到最初的 1-5 分，看看这次学习带来了什么变化。",
  ratingLabel: "当前自评分",
  ratingHint: "评分已同步到账号，用来帮你回顾变化。",
  ratingSaved: "已保存",
  ratingError: "评分保存失败，已留在本机。",
  reviewPlanTitle: "回访计划",
  reviewPlanDesc: "明天、3 天、1 周后各回来复习一次，比一次学完更持久。",
  reviewPlanCta: "回到课程页",
  weeklyReviewCta: "加入本周复盘",
};

const en: typeof zh = {
  back: "Back",
  loadError: "Unable to load course",
  retry: "Retry",
  objectives: "Learning objectives",
  content: "Lesson content",
  example: "Example",
  practice: "Practice",
  quiz: "Self-check",
  steps: "Step {n}/5",
  minutes: "{n} min",
  xp: "+{n} XP",
  complete: "Mark complete",
  completed: "Completed",
  nextLesson: "Next lesson",
  prev: "Previous",
  next: "Next",
  locked: "Pro lesson",
  lockedDesc: "Free users can preview the first lesson. Upgrade to Pro to unlock every lesson and learning progress.",
  upgrade: "Upgrade to Pro",
  notesTitle: "My notes",
  notesPlaceholder: "Write down key points and your thoughts…",
  saveNotes: "Save notes",
  notesSaved: "Notes saved",
  check: "Check answer",
  correct: "Correct",
  wrong: "Not quite. See the explanation below.",
  again: "Try again",
  courseDone: "Course completed",
  expertTip: "Expert tip",
  baselineTitle: "Course starting self-rating",
  baselineDesc: "Before you start, rate the ability this course targets from 1 to 5. You will compare it again at the end.",
  outcomeTitle: "Course outcome self-rating",
  outcomeDesc: "Course complete. Return to your starting 1-5 rating and see what this learning changed.",
  ratingLabel: "Current self-rating",
  ratingHint: "Saved to your account so you can review change across devices.",
  ratingSaved: "Saved",
  ratingError: "Couldn't sync rating; kept on this device.",
  reviewPlanTitle: "Review plan",
  reviewPlanDesc: "Come back tomorrow, in 3 days, and in 1 week. Spaced review lasts longer than one session.",
  reviewPlanCta: "Back to course",
  weeklyReviewCta: "Add to this week's review",
};

const ja: typeof zh = {
  back: "戻る",
  loadError: "コースを読み込めません",
  retry: "再試行",
  objectives: "学習目標",
  content: "レッスン内容",
  example: "例",
  practice: "練習",
  quiz: "セルフチェック",
  steps: "ステップ {n}/5",
  minutes: "{n}分",
  xp: "+{n}XP",
  complete: "完了にする",
  completed: "完了",
  nextLesson: "次のレッスン",
  prev: "前へ",
  next: "次へ",
  locked: "Proレッスン",
  lockedDesc: "無料ユーザーは最初のレッスンを試せます。Proで全レッスンと学習進捗を解放します。",
  upgrade: "Proにアップグレード",
  notesTitle: "ノート",
  notesPlaceholder: "重要なポイントと自分の考えを書き留めましょう…",
  saveNotes: "ノートを保存",
  notesSaved: "ノートを保存しました",
  check: "答えを確認",
  correct: "正解",
  wrong: "もう一度考えてみましょう。解説は下にあります。",
  again: "やり直す",
  courseDone: "コース完了",
  expertTip: "専門家のヒント",
  baselineTitle: "コース開始時の自己評価",
  baselineDesc: "開始前に、このコースが対象とする能力を1〜5で評価してください。最後に再度比較します。",
  outcomeTitle: "コース成果の自己評価",
  outcomeDesc: "コースが完了しました。最初の1〜5評価に戻り、今回の学習で何が変わったかを確認しましょう。",
  ratingLabel: "現在の自己評価",
  ratingHint: "アカウントに同期され、変化の振り返りに使われます。",
  ratingSaved: "保存しました",
  ratingError: "評価の同期に失敗しました。この端末に保存されています。",
  reviewPlanTitle: "復習プラン",
  reviewPlanDesc: "明日、3日後、1週間後に戻って復習しましょう。一度に終えるより効果的です。",
  reviewPlanCta: "コースページへ戻る",
  weeklyReviewCta: "今週の振り返りに追加",
};

function readCourseRating(courseId: string): { baseline: number | null; outcome: number | null } {
  if (typeof window === "undefined" || !courseId) return { baseline: null, outcome: null };
  try {
    const raw = localStorage.getItem(`mq-course-outcome-${courseId}`);
    if (!raw) return { baseline: null, outcome: null };
    const parsed = JSON.parse(raw);
    return {
      baseline: typeof parsed.baseline === "number" ? parsed.baseline : null,
      outcome: typeof parsed.outcome === "number" ? parsed.outcome : null,
    };
  } catch {
    return { baseline: null, outcome: null };
  }
}

export default function LessonPage() {
  const params = useParams<{ courseId: string; lessonId: string }>();
  const courseId = params?.courseId || "";
  const lessonId = params?.lessonId || "";
  const { user } = useAuth();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const isPro = user?.plan === "pro";
  const [data, setData] = useState<LessonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [step, setStep] = useState(0);
  const [notes, setNotes] = useState("");
  const [quizState, setQuizState] = useState<{ selected: number | null; checked: boolean }>({ selected: null, checked: false });
  const [quizTries, setQuizTries] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [baseline, setBaseline] = useState<number | null>(() => readCourseRating(courseId).baseline);
  const [outcome, setOutcome] = useState<number | null>(() => readCourseRating(courseId).outcome);

  const load = useCallback(() => {
    fetch(`/api/growth/courses/${encodeURIComponent(courseId)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setData(d);
        setNotes(d.lessonNotes?.[lessonId] || "");
        setCompleted((d.completedLessons || []).includes(lessonId));
        setBaseline(d.baselineRating ?? readCourseRating(courseId).baseline);
        setOutcome(d.outcomeRating ?? readCourseRating(courseId).outcome);
        setQuizTries(0);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, [courseId, lessonId]);

  useEffect(() => {
    if (courseId && lessonId) load();
  }, [courseId, lessonId, load]);

  async function saveRating(kind: "baseline" | "outcome", value: number) {
    const next = {
      baseline: kind === "baseline" ? value : baseline,
      outcome: kind === "outcome" ? value : outcome,
    };
    if (kind === "baseline") setBaseline(value);
    else setOutcome(value);
    localStorage.setItem(`mq-course-outcome-${courseId}`, JSON.stringify(next));
    let synced = false;
    try {
      const res = await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/rating`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, value }),
      });
      if (res.ok) {
        synced = true;
        const data = await res.json();
        if (typeof data.baselineRating === "number") setBaseline(data.baselineRating);
        if (typeof data.outcomeRating === "number") setOutcome(data.outcomeRating);
      }
    } finally {
      showToast(synced ? t.ratingSaved : t.ratingError, synced ? "success" : "error");
    }
  }

  async function saveQuizResult(correct: number, total: number, attempts: number) {
    try {
      await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizCorrect: correct, quizTotal: total, quizAttempts: attempts }),
      });
    } catch {
      // The local answer stays visible even if sync fails.
    }
  }

  const lessonIndex = useMemo(() => (data?.content.lessons || []).findIndex((l) => l.id === lessonId), [data, lessonId]);
  const lesson: CourseLesson | undefined = data?.content.lessons[lessonIndex];
  const nextLesson = data?.content.lessons[lessonIndex + 1];

  async function completeLesson() {
    setBusy(true);
    try {
      const res = await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true }),
      });
      if (res.ok) {
        const result = await res.json();
        setCompleted(true);
        setData((prev) => prev ? { ...prev, completedLessons: result.completedLessons, courseStatus: result.courseStatus } : prev);
        const xp = lesson?.type === "checkpoint" ? 20 : 10;
        showToast(t.xp.replace("{n}", String(xp)), "success");
      }
    } finally {
      setBusy(false);
    }
  }

  async function saveNotes() {
    setSaving(true);
    try {
      const res = await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      if (res.ok) showToast(t.notesSaved, "success");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo={`/growth/courses/${courseId}`} backLabel={t.back} />
        <main className="max-w-3xl mx-auto px-6 py-8"><div className="animate-pulse space-y-4"><div className="h-8 w-56 mq-skeleton rounded-lg" /><div className="h-64 mq-skeleton rounded-2xl" /></div></main>
      </div>
    );
  }

  if (error || !data || !lesson) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo={`/growth/courses/${courseId}`} backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => { setLoading(true); setError(false); load(); }} className="mq-primary-btn px-4 py-2">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const locked = !isPro && lessonIndex > 0;
  const unit = data.content.units.find((u) => u.id === lesson.unitId);
  const stepTitles = [t.objectives, t.content, t.example, t.practice, t.quiz];
  const xp = lesson.type === "checkpoint" ? 20 : 10;
  const allDone = data.completedLessons.length >= data.content.lessons.length;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo={`/growth/courses/${courseId}`} backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="min-w-0">
            <p className="text-[10px] text-slate-500 mb-1">{unit ? (lang === "ja" ? unit.titleJa || unit.titleEn : zhMode ? unit.titleZh : unit.titleEn) : ""} · {t.minutes.replace("{n}", String(lesson.minutes))}</p>
            <h1 className="text-xl font-semibold break-words">{zhMode ? lesson.titleZh : lesson.titleEn}</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-slate-500">{t.steps.replace("{n}", String(step + 1))}</span>
            <span className="text-[10px] text-emerald-400">{t.xp.replace("{n}", String(xp))}</span>
          </div>
        </div>

        {locked ? (
          <section className="rounded-xl border border-pink-500/25 bg-pink-500/10 p-6 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-pink-400 mb-2"><Lock className="w-4 h-4" />{t.locked}</div>
            <p className="text-xs text-slate-400 mb-4">{t.lockedDesc}</p>
            <Link href="/pricing" className="mq-pink-btn px-4 py-2">{t.upgrade}<ArrowRight className="w-3.5 h-3.5" /></Link>
          </section>
        ) : (
          <>
            <div className="flex items-center gap-1.5 mb-6">
              {stepTitles.map((label, i) => (
                <button
                  key={label}
                  onClick={() => setStep(i)}
                  className={"text-[10px] px-2.5 py-1.5 rounded-md border transition-colors " + (i === step ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/40" : i < step ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" : "text-slate-500 border-slate-700")}
                >
                  {label}
                </button>
              ))}
            </div>

            <section className="mq-surface mq-card-accent rounded-2xl p-6 md:p-8">
              {step === 0 && (
                <div>
                  <h2 className="text-sm font-semibold mb-4">{t.objectives}</h2>
                  <ul className="space-y-3">
                    {((zhMode ? lesson.objectivesZh : lesson.objectivesEn) || []).map((obj, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                        <span className="mq-phase-num shrink-0">{String(i + 1).padStart(2, "0")}</span>
                        {obj}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                    <p className="text-xs font-semibold text-indigo-300 mb-1">{t.baselineTitle}</p>
                    <p className="text-[10px] text-slate-500 mb-3">{t.baselineDesc}</p>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          onClick={() => saveRating("baseline", n)}
                          className={"w-9 h-9 rounded-lg border text-sm font-semibold transition-colors " + (baseline === n ? "bg-indigo-500 text-white border-indigo-500" : "text-slate-400 border-slate-700 hover:border-indigo-500/50 hover:text-indigo-300")}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                    {baseline != null && <p className="text-[10px] text-slate-400 mt-2">{t.ratingLabel}: {baseline}/5 · {t.ratingHint}</p>}
                  </div>
                </div>
              )}
              {step === 1 && (
                <div>
                  <h2 className="text-sm font-semibold mb-4">{t.content}</h2>
                  <div className="space-y-3">
                    {(zhMode ? lesson.bodyZh : lesson.bodyEn).map((paragraph, i) => (
                      <p key={i} className="text-sm text-slate-300 leading-relaxed">{paragraph}</p>
                    ))}
                  </div>
                </div>
              )}
              {step === 2 && (
                <div>
                  <h2 className="text-sm font-semibold mb-4">{t.example}</h2>
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p className="text-sm text-slate-300 leading-relaxed">{zhMode ? lesson.exampleZh : lesson.exampleEn}</p>
                  </div>
                  {lesson.expertTipEn && (
                    <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                      <p className="text-[10px] text-amber-400 mb-1">{t.expertTip}</p>
                      <p className="text-sm text-slate-300 leading-relaxed">{zhMode ? lesson.expertTipZh : lesson.expertTipEn}</p>
                    </div>
                  )}
                </div>
              )}
              {step === 3 && (
                <div>
                  <h2 className="text-sm font-semibold mb-4">{t.practice}</h2>
                  <ul className="space-y-2.5 mb-6">
                    {(zhMode ? lesson.tasksZh : lesson.tasksEn).map((task, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                        {task}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[10px] text-slate-500 mb-2">{t.notesTitle}</p>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={5} placeholder={t.notesPlaceholder} className="mq-input resize-none mb-2" />
                  <button onClick={saveNotes} disabled={saving} className="mq-ghost-btn px-3 py-1.5 disabled:opacity-50">{saving ? "..." : t.saveNotes}</button>
                </div>
              )}
              {step === 4 && (
                <div>
                  <h2 className="text-sm font-semibold mb-3">{t.quiz}</h2>
                  <p className="text-sm text-slate-300 mb-4">{zhMode ? lesson.quiz.questionZh : lesson.quiz.questionEn}</p>
                  <div className="space-y-2">
                    {(zhMode ? lesson.quiz.optionsZh : lesson.quiz.optionsEn).map((option, i) => {
                      const selected = quizState.selected === i;
                      const correct = quizState.checked && i === lesson.quiz.answer;
                      const wrong = quizState.checked && selected && i !== lesson.quiz.answer;
                      return (
                        <button
                          key={i}
                          onClick={() => setQuizState({ selected: i, checked: false })}
                          disabled={Boolean(quizState.checked)}
                          className={"block w-full text-left text-sm px-4 py-3 rounded-xl border transition-colors disabled:cursor-default " + (correct ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : wrong ? "bg-red-500/10 text-red-400 border-red-500/30" : selected ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/40" : "border-slate-700 text-slate-400 hover:border-slate-500")}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {!quizState.checked ? (
                    <button
                      onClick={() => {
                        const correct = quizState.selected === lesson.quiz.answer ? 1 : 0;
                        const nextAttempts = quizTries + 1;
                        setQuizState((s) => ({ ...s, checked: true }));
                        setQuizTries(nextAttempts);
                        void saveQuizResult(correct, 1, nextAttempts);
                      }}
                      disabled={quizState.selected == null}
                      className="mq-primary-btn px-4 py-2 mt-4 disabled:opacity-40"
                    >
                      {t.check}
                    </button>
                  ) : (
                    <div className="mt-4">
                      <p className={"text-sm font-medium " + (quizState.selected === lesson.quiz.answer ? "text-emerald-400" : "text-amber-400")}>
                        {quizState.selected === lesson.quiz.answer ? t.correct : t.wrong}
                      </p>
                      <p className="text-sm text-slate-400 leading-relaxed mt-1">{zhMode ? lesson.quiz.explainZh : lesson.quiz.explainEn}</p>
                      <button onClick={() => setQuizState({ selected: null, checked: false })} className="text-xs text-indigo-400 hover:text-indigo-300 mt-3">{t.again}</button>
                    </div>
                  )}
                </div>
              )}
            </section>

            {completed && (
              <section className="mt-6 rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
                <p className="text-xs font-semibold text-violet-300 mb-1">{t.reviewPlanTitle}</p>
                <p className="text-[10px] text-slate-500 leading-relaxed">{t.reviewPlanDesc}</p>
                <Link href="/growth" className="mt-3 inline-flex items-center gap-1 text-[10px] text-violet-400 hover:text-violet-300 transition-colors">
                  {t.weeklyReviewCta}<ArrowRight className="w-3 h-3" />
                </Link>
              </section>
            )}

            {completed && allDone && (
              <section className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <p className="text-xs font-semibold text-emerald-300 mb-1">{t.outcomeTitle}</p>
                <p className="text-[10px] text-slate-500 mb-3">{t.outcomeDesc}</p>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => saveRating("outcome", n)}
                      className={"w-9 h-9 rounded-lg border text-sm font-semibold transition-colors " + (outcome === n ? "bg-emerald-500 text-white border-emerald-500" : "text-slate-400 border-slate-700 hover:border-emerald-500/50 hover:text-emerald-300")}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                {outcome != null && baseline != null && (
                  <p className="text-[10px] text-slate-400 mt-2">{t.ratingLabel}: {baseline} → {outcome} · {t.ratingHint}</p>
                )}
              </section>
            )}

            <div className="flex items-center justify-between mt-6">
              <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 disabled:opacity-30 transition-colors">
                <ArrowLeft className="w-4 h-4" />{t.prev}
              </button>
              <div className="flex items-center gap-3">
                {!completed && (
                  <button onClick={completeLesson} disabled={busy} className="mq-ghost-btn px-4 py-2 disabled:opacity-50">
                    {completed ? t.completed : t.complete}
                  </button>
                )}
                {completed && nextLesson ? (
                  <Link href={`/growth/courses/${courseId}/lesson/${nextLesson.id}`} className="mq-primary-btn px-4 py-2">
                    {t.nextLesson}<ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : completed && allDone ? (
                  <Link href={`/growth/courses/${courseId}`} className="mq-primary-btn px-4 py-2">
                    {t.courseDone}<ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : completed ? (
                  <Link href={`/growth/courses/${courseId}`} className="mq-primary-btn px-4 py-2">
                    {t.back}<ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <button onClick={() => setStep((s) => Math.min(4, s + 1))} disabled={step === 4} className="mq-primary-btn px-4 py-2 disabled:opacity-40">
                    {t.next}<ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

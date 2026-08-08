"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import { useI18n, useLang } from "@/lib/i18n";
import type { CourseLesson, CourseUnit } from "@/lib/course-content";
import type { CourseMastery } from "@/lib/course-mastery";
import { COURSE_LIBRARY } from "@/lib/courses";
import { COURSE_TITLE_JA, COURSE_META_JA } from "@/lib/courses-ja";
import { showToast } from "@/lib/toast";
import { ArrowRight, BookOpen, CheckCircle2, Circle, Gauge, Lock, RotateCcw, Star } from "lucide-react";

interface CoursePageData {
  course: {
    id: string;
    titleEn: string;
    titleZh: string;
    providerEn: string;
    providerZh: string;
    levelEn: string;
    levelZh: string;
    durationEn: string;
    durationZh: string;
    whyEn: string;
    whyZh: string;
    category: string;
  };
  content: {
    introEn: string;
    introZh: string;
    lessons: CourseLesson[];
    units: CourseUnit[];
  };
  completedLessons: string[];
  lessonNotes: Record<string, string>;
  courseStatus: "saved" | "in-progress" | "done";
  courseXp: number;
  baselineRating: number | null;
  outcomeRating: number | null;
  reviewCount: number;
  lastReviewedAt: string | null;
  mastery: CourseMastery;
}

const zh = {
  back: "返回",
  loadError: "无法加载课程",
  retry: "重试",
  progress: "课时进度",
  completed: "已完成 {n}/{total}",
  lesson: "课时",
  minutes: "{n} 分钟",
  tasks: "练习任务",
  contentTitle: "课时内容",
  complete: "标记完成",
  undo: "取消完成",
  unlocked: "已解锁",
  locked: "Pro 课时",
  lockedDesc: "免费用户可试看第一课；升级 Pro 解锁全部课时与进度追踪。",
  upgrade: "升级 Pro",
  done: "课程已完成",
  courseDone: "全部课时完成，可以去成长页复盘并设置下一步。",
  ratingTitle: "学习前后自评",
  ratingBefore: "学习前",
  ratingAfter: "学习后",
  ratingPrompt: "课程已学完，回来给成果打个分吧。",
  ratingHint: "评分已同步到账号，用来帮你回顾变化。",
  ratingSaved: "已保存",
  ratingError: "评分保存失败，已留在本机。",
  masteryTitle: "课程掌握度",
  masteryDesc: "综合课时完成、自检正确、笔记与复习轮次得出的行为指标。",
  masteryScore: "掌握分",
  masteryCompletion: "完成度",
  masteryQuiz: "自检正确率",
  masteryNotes: "笔记覆盖",
  masteryReview: "复习轮次",
  masteryEmpty: "完成课时并做自检后生成",
  markReview: "完成本轮复习",
  reviewMarked: "复习已记录",
  continueLearning: "继续学习",
  startLearning: "开始学习",
  nextCourse: "下一门推荐课程",
  notesTitle: "我的笔记",
  notesPlaceholder: "写下这课的关键点和你的想法…",
  notesSave: "保存笔记",
  notesSaved: "笔记已保存",
  certificate: "完成证书",
  certificateDesc: "已完成本课程全部课时",
  print: "打印证书",
  quizTitle: "自检",
  quizHint: "选一个答案，再点击确认。",
  check: "确认答案",
  correct: "回答正确",
  wrong: "再想想，答案见下方解释",
  again: "重新作答",
  unit: "单元",
  objectives: "学习目标",
  example: "示例",
  expertTip: "专家提示",
  curriculum: "课程目录",
  courseXp: "学习积分 {n}",
  lessonTypes: {
    foundation: "入门",
    concept: "概念",
    example: "示例",
    practice: "练习",
    checkpoint: "检查",
    reflection: "复盘",
  } as Record<string, string>,
  openLesson: "进入学习",
};

const en: typeof zh = {
  back: "Back",
  loadError: "Unable to load course",
  retry: "Retry",
  progress: "Lesson progress",
  completed: "{n}/{total} completed",
  lesson: "Lesson",
  minutes: "{n} min",
  tasks: "Practice tasks",
  contentTitle: "Lesson content",
  complete: "Mark complete",
  undo: "Undo complete",
  unlocked: "Unlocked",
  locked: "Pro lesson",
  lockedDesc: "Free users can preview the first lesson. Upgrade to Pro to unlock every lesson and full progress tracking.",
  upgrade: "Upgrade to Pro",
  done: "Course completed",
  courseDone: "All lessons are complete. Return to Growth to review and set your next step.",
  ratingTitle: "Before & after self-rating",
  ratingBefore: "Before",
  ratingAfter: "After",
  ratingPrompt: "Course complete. Rate your outcome now.",
  ratingHint: "Saved to your account so you can review change across devices.",
  ratingSaved: "Saved",
  ratingError: "Couldn't sync rating; kept on this device.",
  masteryTitle: "Course mastery",
  masteryDesc: "A behavior score from lesson completion, quiz accuracy, notes, and review rounds.",
  masteryScore: "Mastery",
  masteryCompletion: "Completion",
  masteryQuiz: "Quiz accuracy",
  masteryNotes: "Notes",
  masteryReview: "Review rounds",
  masteryEmpty: "Complete lessons and self-checks to generate a score.",
  markReview: "Mark review done",
  reviewMarked: "Review recorded",
  continueLearning: "Continue learning",
  startLearning: "Start learning",
  nextCourse: "Next recommended course",
  notesTitle: "My notes",
  notesPlaceholder: "Write down key points and your thoughts…",
  notesSave: "Save notes",
  notesSaved: "Notes saved",
  certificate: "Certificate of Completion",
  certificateDesc: "Completed all lessons in this course",
  print: "Print certificate",
  quizTitle: "Self-check",
  quizHint: "Pick an answer, then confirm.",
  check: "Check answer",
  correct: "Correct",
  wrong: "Not quite. See the explanation below.",
  again: "Try again",
  unit: "Unit",
  objectives: "Learning objectives",
  example: "Example",
  expertTip: "Expert tip",
  curriculum: "Curriculum",
  courseXp: "{n} learning points",
  lessonTypes: {
    foundation: "Foundation",
    concept: "Concept",
    example: "Example",
    practice: "Practice",
    checkpoint: "Checkpoint",
    reflection: "Reflection",
  } as Record<string, string>,
  openLesson: "Open Lesson",
};

const ja: typeof zh = {
  back: "戻る",
  loadError: "コースを読み込めません",
  retry: "再試行",
  progress: "レッスン進捗",
  completed: "完了 {n}/{total}",
  lesson: "レッスン",
  minutes: "{n}分",
  tasks: "練習タスク",
  contentTitle: "レッスン内容",
  complete: "完了にする",
  undo: "完了を取り消す",
  unlocked: "解放済み",
  locked: "Proレッスン",
  lockedDesc: "無料ユーザーは最初のレッスンを試せます。Proで全レッスンと進捗管理を解放します。",
  upgrade: "Proにアップグレード",
  done: "コース完了",
  courseDone: "すべてのレッスンが完了しました。成長ページに戻って振り返りと次のステップを設定しましょう。",
  ratingTitle: "学習前後の自己評価",
  ratingBefore: "学習前",
  ratingAfter: "学習後",
  ratingPrompt: "コース完了。成果を評価しましょう。",
  ratingHint: "アカウントに同期され、変化の振り返りに使われます。",
  ratingSaved: "保存しました",
  ratingError: "評価の同期に失敗しました。この端末に保存されています。",
  masteryTitle: "コース習熟度",
  masteryDesc: "レッスン完了、セルフチェック、ノート、復習回数から算出する行動指標です。",
  masteryScore: "習熟度",
  masteryCompletion: "完了度",
  masteryQuiz: "自習正答率",
  masteryNotes: "ノート",
  masteryReview: "復習回数",
  masteryEmpty: "レッスンとセルフチェックを完了するとスコアが生成されます。",
  markReview: "今回の復習を完了",
  reviewMarked: "復習を記録しました",
  continueLearning: "学習を続ける",
  startLearning: "学習を始める",
  nextCourse: "次のおすすめコース",
  notesTitle: "ノート",
  notesPlaceholder: "重要なポイントと自分の考えを書き留めましょう…",
  notesSave: "ノートを保存",
  notesSaved: "ノートを保存しました",
  certificate: "修了証",
  certificateDesc: "このコースの全レッスンを完了しました",
  print: "修了証を印刷",
  quizTitle: "セルフチェック",
  quizHint: "答えを選んで確認しましょう。",
  check: "答えを確認",
  correct: "正解",
  wrong: "もう一度考えてみましょう。解説は下にあります。",
  again: "やり直す",
  unit: "ユニット",
  objectives: "学習目標",
  example: "例",
  expertTip: "専門家のヒント",
  curriculum: "カリキュラム",
  courseXp: "学習ポイント {n}",
  lessonTypes: {
    foundation: "基礎",
    concept: "概念",
    example: "例",
    practice: "練習",
    checkpoint: "確認",
    reflection: "振り返り",
  } as Record<string, string>,
  openLesson: "レッスンへ",
};

export default function CoursePage() {
  const params = useParams<{ courseId: string }>();
  const courseId = params?.courseId || "";
  const { user } = useAuth();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const isPro = user?.plan === "pro";
  const [data, setData] = useState<CoursePageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [savingNote, setSavingNote] = useState<string | null>(null);
  const [quizState, setQuizState] = useState<Record<string, { selected: number | null; checked: boolean }>>({});
  const [quizTries, setQuizTries] = useState<Record<string, number>>({});
  const [today] = useState(() => new Date().toLocaleDateString());

  const load = useCallback(() => {
    fetch(`/api/growth/courses/${encodeURIComponent(courseId)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setData(d);
        setNotes(d.lessonNotes || {});
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, [courseId]);

  useEffect(() => {
    if (courseId) load();
  }, [courseId, load]);

  async function toggleLesson(lessonId: string, completed: boolean) {
    setBusy(lessonId);
    try {
      const res = await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed }),
      });
      if (res.ok) {
        const result = await res.json();
        setData((prev) => prev ? { ...prev, completedLessons: result.completedLessons, courseStatus: result.courseStatus } : prev);
      }
    } finally {
      setBusy(null);
    }
  }

  async function saveNotes(lessonId: string) {
    setSavingNote(lessonId);
    try {
      const res = await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notes[lessonId] || "" }),
      });
      if (res.ok) {
        const result = await res.json();
        setNotes((prev) => ({ ...prev, [lessonId]: result.notes || "" }));
        showToast(t.notesSaved, "success");
      }
    } finally {
      setSavingNote(null);
    }
  }

  async function saveRating(kind: "baseline" | "outcome", value: number) {
    try {
      const res = await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/rating`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, value }),
      });
      if (!res.ok) {
        showToast(t.ratingError, "error");
        return;
      }
      const result = await res.json();
      setData((prev) => prev ? {
        ...prev,
        baselineRating: typeof result.baselineRating === "number" ? result.baselineRating : prev.baselineRating,
        outcomeRating: typeof result.outcomeRating === "number" ? result.outcomeRating : prev.outcomeRating,
      } : prev);
      showToast(t.ratingSaved, "success");
    } catch {
      showToast(t.ratingError, "error");
    }
  }

  async function saveQuizResult(lessonId: string, correct: number, total: number, attempts: number) {
    try {
      await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizCorrect: correct, quizTotal: total, quizAttempts: attempts }),
      });
    } catch {
      // Keep the local answer visible even if sync fails.
    }
  }

  async function markReviewed() {
    try {
      const res = await fetch(`/api/growth/courses/${encodeURIComponent(courseId)}/review`, { method: "POST" });
      if (!res.ok) return;
      const result = await res.json();
      setData((prev) => prev ? {
        ...prev,
        reviewCount: result.reviewCount,
        lastReviewedAt: result.lastReviewedAt,
        mastery: result.mastery,
      } : prev);
      showToast(t.reviewMarked, "success");
    } catch {
      // Keep the page usable if the review sync fails.
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/growth" backLabel={t.back} />
        <main className="max-w-4xl mx-auto px-6 py-8"><div className="animate-pulse space-y-4"><div className="h-8 w-64 mq-skeleton rounded-lg" /><div className="h-32 mq-skeleton rounded-xl" /><div className="h-56 mq-skeleton rounded-xl" /></div></main>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/growth" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => { setLoading(true); setError(false); load(); }} className="mq-primary-btn px-4 py-2">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const { course, content, completedLessons } = data;
  const total = content.lessons.length;
  const doneCount = completedLessons.length;
  const pct = Math.round((doneCount / total) * 100);
  const nextLesson = content.lessons.find((lesson) => !completedLessons.includes(lesson.id)) || content.lessons[0];
  const nextCourse = COURSE_LIBRARY.find((c) => c.id !== courseId && c.category === course.category) || COURSE_LIBRARY.find((c) => c.id !== courseId);
  const baseline = data.baselineRating;
  const outcome = data.outcomeRating;
  const ratingDelta = baseline != null && outcome != null ? outcome - baseline : null;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/growth" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <section className="relative mb-8 overflow-hidden rounded-2xl mq-surface p-6 md:p-8">
          <div className="pointer-events-none absolute inset-0 mq-hero-wash" />
          <div className="pointer-events-none absolute inset-0 mq-dotgrid opacity-30" />
          <div className="relative">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div className="min-w-0">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">{lang === "ja" ? (COURSE_META_JA[course.id]?.providerJa || course.providerEn) : zhMode ? course.providerZh : course.providerEn}</span>
                <h1 className="text-2xl font-semibold tracking-tight mt-3">{lang === "ja" ? (COURSE_TITLE_JA[course.id] || course.titleEn) : zhMode ? course.titleZh : course.titleEn}</h1>
                <p className="text-sm text-slate-400 mt-2">{lang === "ja" ? (COURSE_META_JA[course.id]?.whyJa || course.whyEn) : zhMode ? course.whyZh : course.whyEn}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-3xl font-bold text-indigo-400">{pct}%</p>
                <p className="text-[10px] text-slate-500 mt-1">{t.completed.replace("{n}", String(doneCount)).replace("{total}", String(total))}</p>
                {data.courseXp > 0 && <p className="text-[10px] text-emerald-400 mt-1">{t.courseXp.replace("{n}", String(data.courseXp))}</p>}
              </div>
            </div>
            <div className="mq-progress h-2"><span style={{ width: pct + "%" }} /></div>
            <p className="text-xs text-slate-400 leading-relaxed mt-4">{zhMode ? content.introZh : content.introEn}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {[t.objectives, t.example, t.expertTip, t.quizTitle, t.notesTitle, t.certificate].map((label) => (
                <span key={label} className="text-[10px] px-2 py-1 rounded-md bg-navy-850/70 text-slate-400 border border-navy-700/60">{label}</span>
              ))}
            </div>
            <button onClick={() => document.getElementById(nextLesson.id)?.scrollIntoView({ behavior: "smooth", block: "start" })} className="mq-primary-btn px-4 py-2 mt-5">
              {doneCount === total ? t.done : doneCount === 0 ? t.startLearning : t.continueLearning}<ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {(baseline != null || outcome != null || doneCount === total) && (
          <section className="mb-8 mq-surface rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.ratingTitle}</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                <p className="text-[10px] text-slate-500 mb-1">{t.ratingBefore}</p>
                <p className="text-xl font-semibold mq-numeral">{baseline != null ? baseline + "/5" : "—"}</p>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                <p className="text-[10px] text-emerald-400 mb-1">{t.ratingAfter}</p>
                <p className="text-xl font-semibold mq-numeral">{outcome != null ? outcome + "/5" : "—"}</p>
              </div>
            </div>
            {ratingDelta != null && (
              <p className="text-xs text-slate-400">
                {baseline} → {outcome}
                <span className={"ml-2 font-semibold " + (ratingDelta > 0 ? "text-emerald-400" : ratingDelta < 0 ? "text-rose-400" : "text-slate-500")}>
                  {ratingDelta > 0 ? "+" + ratingDelta : ratingDelta}
                </span>
              </p>
            )}
            {doneCount === total && outcome == null && (
              <div className="mt-4">
                <p className="text-xs text-slate-400 mb-2">{t.ratingPrompt}</p>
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
              </div>
            )}
            <p className="text-[10px] text-slate-500 mt-3">{t.ratingHint}</p>
          </section>
        )}

        <section className="mb-8 mq-surface rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold">{t.masteryTitle}</h2>
            </div>
            <div className="text-right">
              <p className="text-2xl font-semibold mq-numeral text-cyan-400">{data.mastery.score ?? "—"}</p>
              <p className="text-[10px] text-slate-500">{t.masteryScore}</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-4">{t.masteryDesc}</p>
          {data.mastery.score == null ? (
            <p className="text-xs text-slate-500">{t.masteryEmpty}</p>
          ) : (
            <div className="space-y-2.5">
              {[
                { label: t.masteryCompletion, value: data.mastery.completion },
                { label: t.masteryQuiz, value: data.mastery.quiz ?? 0 },
                { label: t.masteryNotes, value: data.mastery.notes },
                { label: t.masteryReview, value: data.mastery.review },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <span className="w-24 shrink-0 text-[10px] text-slate-500">{row.label}</span>
                  <div className="flex-1 h-1.5 bg-navy-850/60 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500/70 rounded-full" style={{ width: row.value + "%" }} />
                  </div>
                  <span className="w-8 text-right text-[10px] mq-numeral text-slate-300">{row.value}</span>
                </div>
              ))}
            </div>
          )}
          {doneCount > 0 && (
            <button onClick={markReviewed} className="mq-ghost-btn px-3 py-1.5 mt-4 inline-flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />{t.markReview}
            </button>
          )}
        </section>

        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.curriculum}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {content.units.map((unit, ui) => (
              <button
                key={unit.id}
                onClick={() => document.getElementById(unit.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="mq-surface mq-surface-hover rounded-xl p-4 text-left"
              >
                <p className="text-[10px] text-slate-500 mb-1">{t.unit} {ui + 1} · {unit.lessons.length} {t.lesson}s</p>
                <p className="text-sm font-semibold">{lang === "ja" ? (unit.titleJa || unit.titleEn) : zhMode ? unit.titleZh : unit.titleEn}</p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{lang === "ja" ? (unit.subtitleJa || unit.subtitleEn) : zhMode ? unit.subtitleZh : unit.subtitleEn}</p>
              </button>
            ))}
          </div>
        </section>

        {!isPro && (
          <section className="mb-8 rounded-xl border border-pink-500/25 bg-pink-500/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-pink-400"><Lock className="w-4 h-4" />{t.locked}</div>
              <p className="text-xs text-slate-400 flex-1 min-w-[220px]">{t.lockedDesc}</p>
              <Link href="/pricing" className="mq-pink-btn px-4 py-2">{t.upgrade}<ArrowRight className="w-3.5 h-3.5" /></Link>
            </div>
          </section>
        )}

        {doneCount === total && (
          <div className="mb-8 space-y-4">
            <section className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-5">
              <p className="text-sm font-semibold text-emerald-400 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />{t.done}</p>
              <p className="text-xs text-slate-400 mt-1">{t.courseDone}</p>
            </section>
            <section className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6 text-center">
              <p className="text-[10px] text-slate-400 mb-2">{t.certificate}</p>
              <p className="text-lg font-semibold text-slate-100 mb-1">{user?.name || "—"}</p>
              <p className="text-sm text-emerald-400 mb-1">{lang === "ja" ? (COURSE_TITLE_JA[course.id] || course.titleEn) : zhMode ? course.titleZh : course.titleEn}</p>
              <p className="text-xs text-slate-500 mb-4">{t.certificateDesc} · {today}</p>
              <button onClick={() => window.print()} className="mq-ghost-btn px-4 py-2">{t.print}</button>
            </section>
            {nextCourse && (
              <section className="rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-5">
                <p className="text-xs text-slate-400 mb-2">{t.nextCourse}</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold">{lang === "ja" ? (COURSE_TITLE_JA[nextCourse.id] || nextCourse.titleEn) : zhMode ? nextCourse.titleZh : nextCourse.titleEn}</p>
                  <Link href={`/growth/courses/${nextCourse.id}`} className="mq-primary-btn px-4 py-2">{t.continueLearning}<ArrowRight className="w-3.5 h-3.5" /></Link>
                </div>
              </section>
            )}
          </div>
        )}

        <div className="space-y-8">
          {content.units.map((unit, ui) => {
            const unitDone = unit.lessons.filter((l) => completedLessons.includes(l.id)).length;
            return (
              <section key={unit.id} id={unit.id} className="scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-[10px] text-slate-500 mb-1">{t.unit} {ui + 1} / {content.units.length}</p>
                    <h2 className="text-sm font-semibold">{lang === "ja" ? (unit.titleJa || unit.titleEn) : zhMode ? unit.titleZh : unit.titleEn}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">{lang === "ja" ? (unit.subtitleJa || unit.subtitleEn) : zhMode ? unit.subtitleZh : unit.subtitleEn}</p>
                  </div>
                  <span className="text-[10px] text-slate-500">{unitDone}/{unit.lessons.length}</span>
                </div>
                <div className="space-y-2">
                  {unit.lessons.map((lesson, index) => {
                    const completed = completedLessons.includes(lesson.id);
                    const locked = !isPro && ui === 0 && index > 0;
                    const typeLabel = t.lessonTypes[lesson.type || "foundation"] || t.lessonTypes.foundation;
                    return (
                      <details key={lesson.id} id={lesson.id} className={"mq-surface rounded-xl " + (locked ? "opacity-80" : "")} open={!completed && index === 0 && ui === 0}>
                        <summary className="cursor-pointer select-none flex items-center gap-3 px-5 py-4">
                          <span className="w-6 h-6 rounded-md bg-navy-850/70 text-slate-400 flex items-center justify-center text-[10px] font-semibold">{index + 1}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold truncate">{zhMode ? lesson.titleZh : lesson.titleEn}</span>
                            <span className="block text-[10px] text-slate-500 mt-0.5">{typeLabel} · {t.minutes.replace("{n}", String(lesson.minutes))}</span>
                          </span>
                          {completed ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <Circle className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
                        </summary>
                        <div className="px-5 pb-5 space-y-4">
                          <p className="text-xs text-slate-400 leading-relaxed">{zhMode ? lesson.summaryZh : lesson.summaryEn}</p>
                          {!locked && (
                            <>
                              <div>
                                <p className="text-[10px] text-slate-500 mb-2">{t.objectives}</p>
                                <ul className="space-y-1.5">
                                  {((zhMode ? lesson.objectivesZh : lesson.objectivesEn) || []).map((obj, i) => (
                                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                                      {obj}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-[10px] text-slate-500 mb-2">{t.contentTitle}</p>
                                <div className="space-y-2">
                                  {(zhMode ? lesson.bodyZh : lesson.bodyEn).map((paragraph, i) => (
                                    <p key={i} className="text-xs text-slate-300 leading-relaxed">{paragraph}</p>
                                  ))}
                                </div>
                              </div>
                              {lesson.exampleEn && (
                                <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3">
                                  <p className="text-[10px] text-cyan-400 mb-1">{t.example}</p>
                                  <p className="text-xs text-slate-300 leading-relaxed">{zhMode ? lesson.exampleZh : lesson.exampleEn}</p>
                                </div>
                              )}
                              {lesson.expertTipEn && (
                                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                                  <p className="text-[10px] text-amber-400 mb-1">{t.expertTip}</p>
                                  <p className="text-xs text-slate-300 leading-relaxed">{zhMode ? lesson.expertTipZh : lesson.expertTipEn}</p>
                                </div>
                              )}
                              <div>
                                <p className="text-[10px] text-slate-500 mb-2">{t.tasks}</p>
                                <ul className="space-y-1.5">
                                  {(zhMode ? lesson.tasksZh : lesson.tasksEn).map((task, i) => (
                                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                                      {task}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-[10px] text-slate-500 mb-2">{t.notesTitle}</p>
                                <textarea
                                  value={notes[lesson.id] || ""}
                                  onChange={(e) => setNotes((prev) => ({ ...prev, [lesson.id]: e.target.value }))}
                                  rows={3}
                                  placeholder={t.notesPlaceholder}
                                  className="mq-input resize-none"
                                />
                                <button onClick={() => saveNotes(lesson.id)} disabled={savingNote === lesson.id} className="mq-ghost-btn px-3 py-1.5 mt-2 disabled:opacity-50">
                                  {savingNote === lesson.id ? "..." : t.notesSave}
                                </button>
                              </div>
                              <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                                <p className="text-[10px] text-slate-500 mb-1">{t.quizTitle}</p>
                                <p className="text-xs text-slate-300 mb-2">{zhMode ? lesson.quiz.questionZh : lesson.quiz.questionEn}</p>
                                <div className="space-y-1.5">
                                  {(zhMode ? lesson.quiz.optionsZh : lesson.quiz.optionsEn).map((option, i) => {
                                    const quiz = quizState[lesson.id];
                                    const selected = quiz?.selected === i;
                                    const correct = quiz?.checked && i === lesson.quiz.answer;
                                    const wrong = quiz?.checked && selected && i !== lesson.quiz.answer;
                                    return (
                                      <button
                                        key={i}
                                        onClick={() => setQuizState((prev) => ({ ...prev, [lesson.id]: { selected: i, checked: false } }))}
                                        disabled={Boolean(quiz?.checked)}
                                        className={"block w-full text-left text-xs px-3 py-2 rounded-lg border transition-colors disabled:cursor-default " + (correct ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : wrong ? "bg-red-500/10 text-red-400 border-red-500/30" : selected ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/40" : "border-slate-700 text-slate-400 hover:border-slate-500")}
                                      >
                                        {option}
                                      </button>
                                    );
                                  })}
                                </div>
                                {!quizState[lesson.id]?.checked ? (
                                  <button
                                    onClick={() => {
                                      const selected = quizState[lesson.id]?.selected ?? null;
                                      const nextAttempts = (quizTries[lesson.id] || 0) + 1;
                                      setQuizState((prev) => ({ ...prev, [lesson.id]: { selected, checked: true } }));
                                      setQuizTries((prev) => ({ ...prev, [lesson.id]: nextAttempts }));
                                      void saveQuizResult(lesson.id, selected === lesson.quiz.answer ? 1 : 0, 1, nextAttempts);
                                    }}
                                    disabled={quizState[lesson.id]?.selected == null}
                                    className="mq-ghost-btn px-3 py-1.5 mt-2 disabled:opacity-40"
                                  >
                                    {t.check}
                                  </button>
                                ) : (
                                  <div className="mt-2">
                                    <p className={"text-xs font-medium " + (quizState[lesson.id]?.selected === lesson.quiz.answer ? "text-emerald-400" : "text-amber-400")}>
                                      {quizState[lesson.id]?.selected === lesson.quiz.answer ? t.correct : t.wrong}
                                    </p>
                                    <p className="text-xs text-slate-400 leading-relaxed mt-1">{zhMode ? lesson.quiz.explainZh : lesson.quiz.explainEn}</p>
                                    <button onClick={() => setQuizState((prev) => ({ ...prev, [lesson.id]: { selected: null, checked: false } }))} className="text-[10px] text-indigo-400 hover:text-indigo-300 mt-2">{t.again}</button>
                                  </div>
                                )}
                              </div>
                              <div className="flex justify-end">
                                {locked ? (
                                  <Link href="/pricing" className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg bg-slate-500/10 text-slate-400 border border-slate-600 hover:text-pink-400 hover:border-pink-500/40 transition-colors"><Lock className="w-3 h-3" />{t.locked}</Link>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <Link href={`/growth/courses/${courseId}/lesson/${lesson.id}`} className="mq-primary-btn px-3 py-1.5">
                                      {t.openLesson}<ArrowRight className="w-3 h-3" />
                                    </Link>
                                    <button
                                      onClick={() => toggleLesson(lesson.id, !completed)}
                                      disabled={busy === lesson.id}
                                      className={"inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg border font-medium transition-colors disabled:opacity-50 " + (completed ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" : "bg-indigo-500/10 text-indigo-400 border-indigo-500/25")}
                                    >
                                      {completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                                      {completed ? t.undo : t.complete}
                                    </button>
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      </details>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {doneCount === total && (
          <div className="mt-8 flex justify-center">
            <Link href="/growth" className="mq-primary-btn px-6 py-3">{t.back}<ArrowRight className="w-4 h-4" /></Link>
          </div>
        )}
      </main>
    </div>
  );
}

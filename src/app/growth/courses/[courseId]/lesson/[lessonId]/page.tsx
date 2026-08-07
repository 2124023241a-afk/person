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
};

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
  const [completed, setCompleted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    fetch(`/api/growth/courses/${encodeURIComponent(courseId)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setData(d);
        setNotes(d.lessonNotes?.[lessonId] || "");
        setCompleted((d.completedLessons || []).includes(lessonId));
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
                    <button onClick={() => setQuizState((s) => ({ ...s, checked: true }))} disabled={quizState.selected == null} className="mq-primary-btn px-4 py-2 mt-4 disabled:opacity-40">{t.check}</button>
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

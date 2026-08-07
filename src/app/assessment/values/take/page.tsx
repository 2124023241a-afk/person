"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { valueQuestions } from "@/lib/questions/values";
import { showToast } from "@/lib/toast";
import { valueDimensions } from "@/lib/questions/values";
import { valueDimensionZh, valueQuestionsZh } from "@/lib/questions/values-zh";
import { useI18n, useLang } from "@/lib/i18n";
import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import AppHeader from "@/components/app-header";
import { ArrowLeft, ArrowRight } from "lucide-react";

const STORAGE_KEY = "mindquest-values-progress";

interface ValuesProgress {
  current: number;
  answers: Record<number, number>;
}

const progressStore = createStorageStore<ValuesProgress>(
  STORAGE_KEY,
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as ValuesProgress;
      return parsed && parsed.answers && Object.keys(parsed.answers).length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }
);

const scaleLabelsEn = ["Not at all", "Slightly", "Moderately", "Quite a bit", "Very much"];
const scaleLabelsZh = ["完全不符合", "不太符合", "一般", "比较符合", "非常符合"];
const scaleLabelsJa = ["まったく当てはまらない", "あまり当てはまらない", "どちらでもない", "かなり当てはまる", "非常に当てはまる"];

const zh = {
  back: "返回",
  title: "价值观与动机测评",
  resumeTitle: "继续上次的测评",
  resumeDesc: "你有未完成的价值观测评（已完成 {n}/{total} 题）。",
  resume: "继续",
  startFresh: "重新开始",
  exit: "退出测评",
  previous: "上一题",
  next: "下一题",
  submitting: "提交中...",
  submit: "提交并查看结果",
  submitFailed: "提交失败。",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Values & Motivation",
  resumeTitle: "Resume Previous Session",
  resumeDesc: "You have an unfinished Values assessment ({n}/{total} questions completed).",
  resume: "Resume",
  startFresh: "Start Fresh",
  exit: "Exit to Dashboard",
  previous: "Previous",
  next: "Next",
  submitting: "Submitting...",
  submit: "Submit & See Results",
  submitFailed: "Failed to submit.",
};

const ja: typeof zh = {
  back: "検査",
  title: "価値観・動機検査",
  resumeTitle: "前回のセッションを再開",
  resumeDesc: "未完了の価値観検査があります（{n}/{total}問完了）。",
  resume: "再開",
  startFresh: "最初からやり直す",
  exit: "ダッシュボードへ",
  previous: "前へ",
  next: "次へ",
  submitting: "送信中...",
  submit: "送信して結果を見る",
  submitFailed: "送信に失敗しました。",
};

export default function ValuesTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const scaleLabels = jaMode ? scaleLabelsJa : zhMode ? scaleLabelsZh : scaleLabelsEn;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [resumeDismissed, setResumeDismissed] = useState(false);
  const resumeData = useStorageValue(progressStore);
  const showResume = resumeData !== null && !resumeDismissed;

  function resumeSession() {
    if (!resumeData) return;
    setCurrent(resumeData.current || 0);
    setAnswers(resumeData.answers || {});
    setResumeDismissed(true);
  }

  function startFresh() {
    progressStore.write(null);
    setResumeDismissed(true);
  }

  function saveProgress(idx: number, ans: Record<number, number>) {
    progressStore.write({ current: idx, answers: ans });
  }

  function selectAnswer(score: number) {
    const updated = { ...answers, [valueQuestions[current].id]: score };
    setAnswers(updated);
    saveProgress(current, updated);
  }
  function next() {
    if (current < valueQuestions.length - 1) {
      const n = current + 1;
      setCurrent(n);
      saveProgress(n, answers);
    }
  }
  function prev() {
    if (current > 0) {
      const n = current - 1;
      setCurrent(n);
      saveProgress(n, answers);
    }
  }

  async function handleSubmit() {
    if (Object.keys(answers).length < valueQuestions.length) return;
    setSubmitting(true);
    const payload = valueQuestions.map((q) => ({ questionId: q.id, dimension: q.dimension, score: answers[q.id] }));
    const res = await fetch("/api/assessment/values", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload }),
    });
    if (res.ok) {
      progressStore.write(null);
      router.push("/report/values/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  const question = valueQuestions[current];
  const progress = ((Object.keys(answers).length / valueQuestions.length) * 100).toFixed(0);

  if (showResume) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <h2 className="text-lg font-semibold text-white mb-2">{t.resumeTitle}</h2>
          <p className="text-sm text-slate-400 mb-6">{t.resumeDesc.replace("{n}", String(Object.keys(resumeData?.answers || {}).length)).replace("{total}", String(valueQuestions.length))}</p>
          <div className="flex gap-3 justify-center">
            <button onClick={resumeSession} className="px-6 py-2.5 rounded-lg bg-pink-500 text-white text-sm font-semibold hover:bg-pink-400 transition-colors">{t.resume}</button>
            <button onClick={startFresh} className="px-6 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm hover:bg-slate-800 transition-colors">{t.startFresh}</button>
            <button onClick={() => router.push("/dashboard")} className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors">{t.exit}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/values" backLabel={t.back} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-2 text-xs text-slate-500"><span>{t.title}</span><span>{current + 1} / {valueQuestions.length}</span></div>
        <div className="w-full h-1.5 bg-navy-850/50 rounded-full mb-8"><div className="h-full bg-pink-500 rounded-full transition-all" style={{ width: progress + "%" }} /></div>
        <div className="mb-2 text-[10px] text-slate-500 uppercase tracking-wider">{jaMode ? valueDimensions.find((d) => d.key === question.dimension)?.labelJa || question.dimension : zhMode ? valueDimensionZh[question.dimension] || question.dimension : question.dimension}</div>
        <h2 className="text-xl font-medium mb-10 leading-relaxed">{jaMode ? question.text : zhMode ? valueQuestionsZh[question.id] || question.text : question.text}</h2>
        <div className="space-y-2 mb-8">
          {[1, 2, 3, 4, 5].map((score) => (
            <button key={score} onClick={() => selectAnswer(score)} className={"w-full text-left px-4 py-3 rounded-lg border transition-colors text-sm " + (answers[question.id] === score ? "border-pink-500 bg-pink-500/10 text-white" : "border-slate-600 bg-navy-900 text-slate-400 hover:border-slate-500")}>
              <span className="font-medium mr-3">{score}</span>{scaleLabels[score - 1]}
            </button>
          ))}
        </div>
        <div className="flex justify-between">
          <button onClick={prev} disabled={current === 0} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-slate-500 hover:text-slate-300 disabled:opacity-30 transition-colors"><ArrowLeft className="w-3.5 h-3.5" />{t.previous}</button>
          {current < valueQuestions.length - 1 ? (
            <button onClick={next} disabled={answers[question.id] === undefined} className="inline-flex items-center gap-1.5 px-6 py-2 rounded-lg bg-pink-500 text-white text-xs font-semibold hover:bg-pink-400 disabled:opacity-30 transition-colors">{t.next}<ArrowRight className="w-3.5 h-3.5" /></button>
          ) : (
            <button onClick={handleSubmit} disabled={Object.keys(answers).length < valueQuestions.length || submitting} className="inline-flex items-center gap-1.5 px-6 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 disabled:opacity-30 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-3.5 h-3.5" /></button>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { bigFiveQuestions } from "@/lib/questions/big-five";
import { showToast } from "@/lib/toast";
import { bigFiveQuestionsJa, bigFiveQuestionsZh } from "@/lib/questions/big-five-zh";
import { useI18n, useLang } from "@/lib/i18n";
import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import AppHeader from "@/components/app-header";
import { ArrowLeft, ArrowRight } from "lucide-react";

const STORAGE_KEY = "mindquest-bf-progress";

interface BigFiveProgress {
  current: number;
  answers: Record<number, number>;
}

const progressStore = createStorageStore<BigFiveProgress>(
  STORAGE_KEY,
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as BigFiveProgress;
      return parsed && parsed.answers && Object.keys(parsed.answers).length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }
);

const scaleLabelsEn = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];
const scaleLabelsZh = ["非常不同意", "不同意", "中立", "同意", "非常同意"];
const scaleLabelsJa = ["強く反対", "反対", "どちらでもない", "賛成", "強く賛成"];

const dimZh: Record<string, string> = {
  openness: "经验开放性",
  conscientiousness: "尽责性",
  extraversion: "外向性",
  agreeableness: "宜人性",
  neuroticism: "情绪稳定性",
};

const dimJa: Record<string, string> = {
  openness: "経験への開放性",
  conscientiousness: "誠実性",
  extraversion: "外向性",
  agreeableness: "協調性",
  neuroticism: "感情的安定性",
};

const zh = {
  back: "返回",
  title: "大五人格测评",
  resumeTitle: "继续上次的测评",
  resumeDesc: "你有未完成的大五人格测评（已完成 {n}/{total} 题）。",
  resume: "继续",
  startFresh: "重新开始",
  exit: "退出测评",
  attentionCheck: "注意力校验",
  previous: "上一题",
  next: "下一题",
  submitting: "提交中...",
  submit: "提交并查看结果",
  submitFailed: "提交失败，请重试。",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Big Five Assessment",
  resumeTitle: "Resume Previous Session",
  resumeDesc: "You have an unfinished Big Five assessment ({n}/{total} questions completed).",
  resume: "Resume",
  startFresh: "Start Fresh",
  exit: "Exit to Dashboard",
  attentionCheck: "Attention Check",
  previous: "Previous",
  next: "Next",
  submitting: "Submitting...",
  submit: "Submit & See Results",
  submitFailed: "Failed to submit. Please try again.",
};

const ja: typeof zh = {
  back: "検査",
  title: "ビッグファイブ性格検査",
  resumeTitle: "前回のセッションを再開",
  resumeDesc: "未完了のビッグファイブ検査があります（{n}/{total}問完了）。",
  resume: "再開",
  startFresh: "最初からやり直す",
  exit: "ダッシュボードへ",
  attentionCheck: "注意力チェック",
  previous: "前へ",
  next: "次へ",
  submitting: "送信中...",
  submit: "送信して結果を見る",
  submitFailed: "送信に失敗しました。もう一度お試しください。",
};

export default function BigFiveTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const zhMode = t === zh;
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
    const updated = { ...answers, [bigFiveQuestions[current].id]: score };
    setAnswers(updated);
    saveProgress(current, updated);
  }
  function next() { if (current < bigFiveQuestions.length - 1) { const n = current + 1; setCurrent(n); saveProgress(n, answers); } }
  function prev() { if (current > 0) { const n = current - 1; setCurrent(n); saveProgress(n, answers); } }

  async function handleSubmit() {
    if (Object.keys(answers).length < bigFiveQuestions.length) return;
    setSubmitting(true);
    const payload = bigFiveQuestions.map(q => ({ questionId: q.id, dimension: q.dimension, score: q.reversed ? 6 - answers[q.id] : answers[q.id], rawScore: answers[q.id], reversed: q.reversed, attentionCheck: !!q.attentionCheck, expectedScore: q.expectedScore }));
    const res = await fetch("/api/assessment/big-five", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: payload }) });
    if (res.ok) { progressStore.write(null); router.push("/report/big-five/latest"); }
    else showToast(t.submitFailed, "error");
    setSubmitting(false);
  }

  const question = bigFiveQuestions[current];
  const progress = ((Object.keys(answers).length / bigFiveQuestions.length) * 100).toFixed(0);

  if (showResume) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <h2 className="text-lg font-semibold text-white mb-2">{t.resumeTitle}</h2>
          <p className="text-sm text-slate-400 mb-6">{t.resumeDesc.replace("{n}", String(Object.keys(resumeData?.answers || {}).length)).replace("{total}", String(bigFiveQuestions.length))}</p>
          <div className="flex gap-3 justify-center">
            <button onClick={resumeSession} className="px-6 py-2.5 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.resume}</button>
            <button onClick={startFresh} className="px-6 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm hover:bg-slate-800 transition-colors">{t.startFresh}</button>
            <button onClick={() => router.push("/dashboard")} className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors">{t.exit}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/big-five" backLabel={t.back} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-2 text-xs text-slate-500"><span>{t.title}</span><span>{current + 1} / {bigFiveQuestions.length}</span></div>
        <div className="w-full h-1.5 bg-navy-850/50 rounded-full mb-8"><div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: progress + "%" }} /></div>
        {question.attentionCheck ? (
          <div className="mb-3"><span className="inline-block text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider">{t.attentionCheck}</span></div>
        ) : (
          <div className="mb-2 text-[10px] text-slate-500 uppercase tracking-wider">{jaMode ? dimJa[question.dimension] || question.dimension : zhMode ? dimZh[question.dimension] || question.dimension : question.dimension}</div>
        )}
        <h2 className="text-xl font-medium mb-10 leading-relaxed">{jaMode ? bigFiveQuestionsJa[question.id] || question.text : zhMode ? bigFiveQuestionsZh[question.id] || question.text : question.text}</h2>
        <div className="space-y-2 mb-8">
          {[1, 2, 3, 4, 5].map(score => (
            <button key={score} onClick={() => selectAnswer(score)} className={"w-full text-left px-4 py-3 rounded-lg border transition-colors text-sm " + (answers[question.id] === score ? "border-indigo-500 bg-indigo-500/10 text-white" : "border-slate-600 bg-navy-900 text-slate-400 hover:border-slate-500")}>
              <span className="font-medium mr-3">{score}</span>{scaleLabels[score - 1]}
            </button>
          ))}
        </div>
        <div className="flex justify-between">
          <button onClick={prev} disabled={current === 0} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-slate-500 hover:text-slate-300 disabled:opacity-30 transition-colors"><ArrowLeft className="w-3.5 h-3.5" />{t.previous}</button>
          {current < bigFiveQuestions.length - 1 ? (
            <button onClick={next} disabled={answers[question.id] === undefined} className="inline-flex items-center gap-1.5 px-6 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 disabled:opacity-30 transition-colors">{t.next}<ArrowRight className="w-3.5 h-3.5" /></button>
          ) : (
            <button onClick={handleSubmit} disabled={Object.keys(answers).length < bigFiveQuestions.length || submitting} className="inline-flex items-center gap-1.5 px-6 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 disabled:opacity-30 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-3.5 h-3.5" /></button>
          )}
        </div>
      </div>
    </div>
  );
}

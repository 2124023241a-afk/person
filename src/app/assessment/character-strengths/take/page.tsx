"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { characterStrengthsQuestions } from "@/lib/questions/character-strengths";
import { characterStrengthsQuestionsZh } from "@/lib/questions/character-strengths-zh";
import { characterStrengthsQuestionsJa } from "@/lib/questions/character-strengths-ja";
import { showToast } from "@/lib/toast";
import { useI18n } from "@/lib/i18n";
import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import AppHeader from "@/components/app-header";
import { ArrowLeft, ArrowRight } from "lucide-react";

const STORAGE_KEY = "mindquest-character-strengths-progress";
const scaleLabelsEn = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];
const scaleLabelsZh = ["非常不同意", "不同意", "一般", "同意", "非常同意"];
const scaleLabelsJa = ["強く反対", "反対", "どちらでもない", "賛成", "強く賛成"];

const zh = {
  back: "返回",
  title: "品格优势测评",
  attentionCheck: "注意力校验",
  resumeTitle: "继续上次的测评",
  resumeDesc: "你有未完成的品格优势测评（已完成 {n}/{total} 题）。",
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
  title: "Character Strengths",
  attentionCheck: "Attention Check",
  resumeTitle: "Resume Previous Session",
  resumeDesc: "You have an unfinished Character Strengths assessment ({n}/{total} questions completed).",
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
  back: "テスト",
  title: "品格の強み",
  attentionCheck: "注意チェック",
  resumeTitle: "前回の続きから",
  resumeDesc: "未完了の品格強みテストがあります（{n}/{total} 問完了）。",
  resume: "続ける",
  startFresh: "最初から",
  exit: "ダッシュボードへ",
  previous: "前へ",
  next: "次へ",
  submitting: "送信中...",
  submit: "送信して結果を見る",
  submitFailed: "送信に失敗しました。",
};

interface Progress { current: number; answers: Record<number, number>; }
const progressStore = createStorageStore<Progress>(STORAGE_KEY, (raw) => {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Progress;
    return parsed && parsed.answers && Object.keys(parsed.answers).length > 0 ? parsed : null;
  } catch {
    return null;
  }
});

export default function CharacterStrengthsTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const jaMode = t === ja;
  const scaleLabels = zhMode ? scaleLabelsZh : jaMode ? scaleLabelsJa : scaleLabelsEn;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [resumeDismissed, setResumeDismissed] = useState(false);
  const resumeData = useStorageValue(progressStore);
  const showResume = resumeData !== null && !resumeDismissed;

  function saveProgress(idx: number, ans: Record<number, number>) {
    progressStore.write({ current: idx, answers: ans });
  }
  function selectAnswer(score: number) {
    const updated = { ...answers, [characterStrengthsQuestions[current].id]: score };
    setAnswers(updated);
    saveProgress(current, updated);
  }
  function next() {
    if (current < characterStrengthsQuestions.length - 1) {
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
    if (Object.keys(answers).length < characterStrengthsQuestions.length) return;
    setSubmitting(true);
    const payload = characterStrengthsQuestions.map((q) => ({
      questionId: q.id,
      dimension: q.dimension,
      score: answers[q.id],
      rawScore: answers[q.id],
      attentionCheck: !!q.attentionCheck,
      expectedScore: q.expectedScore,
    }));
    const res = await fetch("/api/assessment/character-strengths", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload }),
    });
    if (res.ok) {
      progressStore.write(null);
      router.push("/report/character-strengths/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  const question = characterStrengthsQuestions[current];
  const questionText = zhMode
    ? (characterStrengthsQuestionsZh[question.id] || question.text)
    : jaMode
      ? (characterStrengthsQuestionsJa[question.id] || question.text)
      : question.text;
  const progress = ((Object.keys(answers).length / characterStrengthsQuestions.length) * 100).toFixed(0);

  if (showResume) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <h2 className="text-lg font-semibold text-white mb-2">{t.resumeTitle}</h2>
          <p className="text-sm text-slate-400 mb-6">{t.resumeDesc.replace("{n}", String(Object.keys(resumeData?.answers || {}).length)).replace("{total}", String(characterStrengthsQuestions.length))}</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setCurrent(resumeData?.current || 0); setAnswers(resumeData?.answers || {}); setResumeDismissed(true); }} className="px-6 py-2.5 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-400 transition-colors">{t.resume}</button>
            <button onClick={() => { progressStore.write(null); setResumeDismissed(true); }} className="px-6 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm hover:bg-slate-800 transition-colors">{t.startFresh}</button>
            <button onClick={() => router.push("/dashboard")} className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors">{t.exit}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/character-strengths" backLabel={t.back} />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>{t.title}</span>
            <span className="mq-numeral">{current + 1}/{characterStrengthsQuestions.length}</span>
          </div>
          <div className="h-1.5 bg-navy-800 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: progress + "%" }} />
          </div>
        </div>

        <div className="mq-surface rounded-2xl p-6 mb-6">
          <p className="text-[10px] text-amber-400/80 mb-3">{question.attentionCheck ? t.attentionCheck : question.dimension}</p>
          <h2 className="text-lg font-semibold leading-relaxed mb-6">{questionText}</h2>
          <div className="space-y-2">
            {scaleLabels.map((label, i) => {
              const score = i + 1;
              const active = answers[question.id] === score;
              return (
                <button
                  key={score}
                  onClick={() => selectAnswer(score)}
                  className={"w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors " + (active ? "border-amber-500/50 bg-amber-500/10 text-amber-300" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-amber-500/40")}
                >
                  <span>{label}</span>
                  <span className={"w-4 h-4 rounded-full border " + (active ? "border-amber-400 bg-amber-400" : "border-slate-600")} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button onClick={prev} disabled={current === 0} className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 disabled:opacity-40 transition-colors"><ArrowLeft className="w-3.5 h-3.5" />{t.previous}</button>
          {current < characterStrengthsQuestions.length - 1 ? (
            <button onClick={next} className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-400 transition-colors">{t.next}<ArrowRight className="w-3.5 h-3.5" /></button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting || Object.keys(answers).length < characterStrengthsQuestions.length} className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-400 transition-colors disabled:opacity-40">{submitting ? t.submitting : t.submit}</button>
          )}
        </div>
      </main>
    </div>
  );
}

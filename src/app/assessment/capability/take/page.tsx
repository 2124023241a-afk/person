"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { capabilityQuestions } from "@/lib/questions/capability";
import { showToast } from "@/lib/toast";
import { capabilityDimensions } from "@/lib/questions/capability";
import { capabilityDimensionZh, capabilityQuestionsZh } from "@/lib/questions/capability-zh";
import { useI18n, useLang } from "@/lib/i18n";
import { createStorageStore, useStorageValue } from "@/lib/local-storage";
import AppHeader from "@/components/app-header";
import { ArrowLeft, ArrowRight } from "lucide-react";

const STORAGE_KEY = "mindquest-capability-progress";

interface CapabilityProgress {
  current: number;
  answers: Record<number, number>;
  body: Record<string, string>;
  bodyDone: boolean;
}

const emptyBody: Record<string, string> = { heightCm: "", weightKg: "", age: "", sleepHours: "", exercisePerWeek: "", stepsPerDay: "" };

const progressStore = createStorageStore<CapabilityProgress>(
  STORAGE_KEY,
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as CapabilityProgress;
      return parsed ? { ...parsed, body: parsed.body || emptyBody } : null;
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
  title: "综合能力档案",
  bodyTitle: "身体基线（可选）",
  bodyDesc: "填写后报告会结合身体数据展示，不参与能力计分。",
  startQuestions: "开始作答",
  height: "身高（cm）",
  weight: "体重（kg）",
  age: "年龄",
  sleep: "平均睡眠（小时）",
  exercise: "每周运动次数",
  steps: "每日步数",
  resumeTitle: "继续上次的测评",
  resumeDesc: "你有未完成的综合能力档案（已完成 {n}/{total} 题）。",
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
  title: "Capability Profile",
  bodyTitle: "Body Baseline (optional)",
  bodyDesc: "These fields add context to your report and are not scored.",
  startQuestions: "Start Questions",
  height: "Height (cm)",
  weight: "Weight (kg)",
  age: "Age",
  sleep: "Avg sleep (hours)",
  exercise: "Exercise sessions / week",
  steps: "Daily steps",
  resumeTitle: "Resume Previous Session",
  resumeDesc: "You have an unfinished Capability Profile ({n}/{total} questions completed).",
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
  title: "総合能力プロフィール",
  bodyTitle: "身体ベースライン（任意）",
  bodyDesc: "入力するとレポートに参考情報として表示されます。能力スコアには含まれません。",
  startQuestions: "質問を開始",
  height: "身長（cm）",
  weight: "体重（kg）",
  age: "年齢",
  sleep: "平均睡眠（時間）",
  exercise: "週あたりの運動回数",
  steps: "1日の歩数",
  resumeTitle: "前回のセッションを再開",
  resumeDesc: "未完了の総合能力プロフィールがあります（{n}/{total}問完了）。",
  resume: "再開",
  startFresh: "最初からやり直す",
  exit: "ダッシュボードへ",
  previous: "前へ",
  next: "次へ",
  submitting: "送信中...",
  submit: "送信して結果を見る",
  submitFailed: "送信に失敗しました。",
};

export default function CapabilityTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const scaleLabels = jaMode ? scaleLabelsJa : zhMode ? scaleLabelsZh : scaleLabelsEn;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [body, setBody] = useState<Record<string, string>>(emptyBody);
  const [bodyDone, setBodyDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resumeDismissed, setResumeDismissed] = useState(false);
  const resumeData = useStorageValue(progressStore);
  const showResume = resumeData !== null && !resumeDismissed;

  function saveProgress(idx: number, ans: Record<number, number>, bodyState: Record<string, string> = body, done: boolean = bodyDone) {
    progressStore.write({ current: idx, answers: ans, body: bodyState, bodyDone: done });
  }

  function resumeSession() {
    if (!resumeData) return;
    setCurrent(resumeData.current || 0);
    setAnswers(resumeData.answers || {});
    setBody(resumeData.body || emptyBody);
    setBodyDone(resumeData.bodyDone || false);
    setResumeDismissed(true);
  }

  function startFresh() {
    progressStore.write(null);
    setResumeDismissed(true);
  }

  function selectAnswer(score: number) {
    const updated = { ...answers, [capabilityQuestions[current].id]: score };
    setAnswers(updated);
    saveProgress(current, updated);
  }
  function next() {
    if (current < capabilityQuestions.length - 1) {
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
    if (Object.keys(answers).length < capabilityQuestions.length) return;
    setSubmitting(true);
    const payload = capabilityQuestions.map((q) => ({ questionId: q.id, dimension: q.dimension, score: answers[q.id] }));
    const num = (k: string) => {
      const v = Number(body[k]);
      return Number.isFinite(v) && v > 0 ? v : undefined;
    };
    const res = await fetch("/api/assessment/capability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        answers: payload,
        body: {
          heightCm: num("heightCm"),
          weightKg: num("weightKg"),
          age: num("age"),
          sleepHours: num("sleepHours"),
          exercisePerWeek: num("exercisePerWeek"),
          stepsPerDay: num("stepsPerDay"),
        },
      }),
    });
    if (res.ok) {
      progressStore.write(null);
      router.push("/report/capability/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  const question = capabilityQuestions[current];
  const progress = ((Object.keys(answers).length / capabilityQuestions.length) * 100).toFixed(0);
  const inputCls = "w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-slate-600 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-rose-500 transition-colors";

  if (showResume) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <h2 className="text-lg font-semibold text-white mb-2">{t.resumeTitle}</h2>
          <p className="text-sm text-slate-400 mb-6">{t.resumeDesc.replace("{n}", String(Object.keys(resumeData?.answers || {}).length)).replace("{total}", String(capabilityQuestions.length))}</p>
          <div className="flex gap-3 justify-center">
            <button onClick={resumeSession} className="px-6 py-2.5 rounded-lg bg-rose-500 text-white text-sm font-semibold hover:bg-rose-400 transition-colors">{t.resume}</button>
            <button onClick={startFresh} className="px-6 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm hover:bg-slate-800 transition-colors">{t.startFresh}</button>
            <button onClick={() => router.push("/dashboard")} className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 transition-colors">{t.exit}</button>
          </div>
        </div>
      </div>
    );
  }

  if (!bodyDone) {
    const fields: Array<[string, string, string]> = [
      ["heightCm", t.height, "number"],
      ["weightKg", t.weight, "number"],
      ["age", t.age, "number"],
      ["sleepHours", t.sleep, "number"],
      ["exercisePerWeek", t.exercise, "number"],
      ["stepsPerDay", t.steps, "number"],
    ];
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/assessment/capability" backLabel={t.back} />
        <div className="max-w-md mx-auto px-4 py-12">
          <h1 className="text-xl font-semibold mb-2">{t.bodyTitle}</h1>
          <p className="text-sm text-slate-400 mb-6">{t.bodyDesc}</p>
          <div className="space-y-4 mb-8">
            {fields.map(([key, label, type]) => (
              <label key={key} className="block">
                <span className="text-xs text-slate-400 mb-1.5 block">{label}</span>
                <input type={type} value={body[key] || ""} onChange={(e) => setBody((b) => ({ ...b, [key]: e.target.value }))} className={inputCls} />
              </label>
            ))}
          </div>
          <button onClick={() => { setBodyDone(true); saveProgress(0, answers, body, true); }} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-rose-500 text-white text-sm font-semibold hover:bg-rose-400 transition-colors">
            {t.startQuestions}<ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/capability" backLabel={t.back} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-2 text-xs text-slate-500"><span>{t.title}</span><span>{current + 1} / {capabilityQuestions.length}</span></div>
        <div className="w-full h-1.5 bg-navy-850/50 rounded-full mb-8"><div className="h-full bg-rose-500 rounded-full transition-all" style={{ width: progress + "%" }} /></div>
        <div className="mb-2 text-[10px] text-slate-500 uppercase tracking-wider">{jaMode ? capabilityDimensions.find((d) => d.key === question.dimension)?.labelJa || question.dimension : zhMode ? capabilityDimensionZh[question.dimension] || question.dimension : question.dimension}</div>
        <h2 className="text-xl font-medium mb-10 leading-relaxed">{jaMode ? question.text : zhMode ? capabilityQuestionsZh[question.id] || question.text : question.text}</h2>
        <div className="space-y-2 mb-8">
          {[1, 2, 3, 4, 5].map((score) => (
            <button key={score} onClick={() => selectAnswer(score)} className={"w-full text-left px-4 py-3 rounded-lg border transition-colors text-sm " + (answers[question.id] === score ? "border-rose-500 bg-rose-500/10 text-white" : "border-slate-600 bg-navy-900 text-slate-400 hover:border-slate-500")}>
              <span className="font-medium mr-3">{score}</span>{scaleLabels[score - 1]}
            </button>
          ))}
        </div>
        <div className="flex justify-between">
          <button onClick={prev} disabled={current === 0} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-slate-500 hover:text-slate-300 disabled:opacity-30 transition-colors"><ArrowLeft className="w-3.5 h-3.5" />{t.previous}</button>
          {current < capabilityQuestions.length - 1 ? (
            <button onClick={next} disabled={answers[question.id] === undefined} className="inline-flex items-center gap-1.5 px-6 py-2 rounded-lg bg-rose-500 text-white text-xs font-semibold hover:bg-rose-400 disabled:opacity-30 transition-colors">{t.next}<ArrowRight className="w-3.5 h-3.5" /></button>
          ) : (
            <button onClick={handleSubmit} disabled={Object.keys(answers).length < capabilityQuestions.length || submitting} className="inline-flex items-center gap-1.5 px-6 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 disabled:opacity-30 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-3.5 h-3.5" /></button>
          )}
        </div>
      </div>
    </div>
  );
}

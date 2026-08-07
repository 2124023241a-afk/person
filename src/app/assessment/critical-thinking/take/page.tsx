"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import TestProgress from "@/components/test-progress";
import { showToast } from "@/lib/toast";
import { useI18n, useLang } from "@/lib/i18n";
import { CRITICAL_THINKING_QUESTIONS } from "@/lib/questions/critical-thinking";
import { ArrowLeft, ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "批判性思维测评",
  progressLabel: "作答进度",
  next: "下一题",
  prev: "上一题",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有题目。",
  subtest: "维度 {n}/4",
};

const en: typeof zh = {
  back: "Back",
  title: "Critical Thinking Assessment",
  progressLabel: "Progress",
  next: "Next",
  prev: "Previous",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all questions.",
  subtest: "Subtest {n}/4",
};

const ja: typeof zh = {
  back: "戻る",
  title: "批判的思考評価",
  progressLabel: "進捗",
  next: "次へ",
  prev: "前へ",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "すべての質問に回答してください。",
  subtest: "サブテスト {n}/4",
};

const SUBTEST_INDEX: Record<string, number> = {
  assumptions: 1,
  deductions: 2,
  inferences: 3,
  arguments: 4,
};

export default function CriticalThinkingTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [current, setCurrent] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const q = CRITICAL_THINKING_QUESTIONS[current];
  const localized = lang === "ja"
    ? { scenario: q.scenarioJa, statement: q.statementJa, prompt: q.promptJa, options: q.optionsJa }
    : lang === "zh"
      ? { scenario: q.scenarioZh, statement: q.statementZh, prompt: q.promptZh, options: q.optionsZh }
      : { scenario: q.scenario, statement: q.statement, prompt: q.prompt, options: q.options };
  const answeredCount = Object.keys(answers).length;

  async function handleSubmit() {
    if (answeredCount !== CRITICAL_THINKING_QUESTIONS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const payload = CRITICAL_THINKING_QUESTIONS.map((item) => ({
      questionId: item.id,
      option: answers[item.id],
    }));
    const res = await fetch("/api/assessment/critical-thinking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload }),
    });
    if (res.ok) {
      router.push("/report/critical-thinking/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/critical-thinking" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-8 text-center">{t.title}</h1>
        <TestProgress answered={answeredCount} total={CRITICAL_THINKING_QUESTIONS.length} label={t.progressLabel} />

        <div className="mq-surface rounded-2xl p-6 md:p-8 mt-6">
          <div className="flex items-center justify-between mb-4">
            <span className="mq-index">{String(current + 1).padStart(2, "0")}</span>
            <span className="text-[10px] text-slate-500">{t.subtest.replace("{n}", String(SUBTEST_INDEX[q.subtest] || 1))}</span>
          </div>
          <p className="text-base font-medium text-slate-100 mb-3">{localized.scenario}</p>
          <p className="text-sm text-slate-300 mb-5">{localized.statement}</p>
          <p className="text-xs text-slate-500 mb-4">{localized.prompt}</p>
          <div className="space-y-2">
            {localized.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                className={"block w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors " + (answers[q.id] === idx ? "border-indigo-500 bg-indigo-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 disabled:opacity-30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />{t.prev}
          </button>
          {current < CRITICAL_THINKING_QUESTIONS.length - 1 ? (
            <button onClick={() => setCurrent((c) => Math.min(CRITICAL_THINKING_QUESTIONS.length - 1, c + 1))} className="mq-primary-btn px-5 py-2.5">
              {t.next}<ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting} className="mq-primary-btn px-5 py-2.5 disabled:opacity-50">
              {submitting ? t.submitting : t.submit}<ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

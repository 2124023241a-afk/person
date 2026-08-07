"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import TestProgress from "@/components/test-progress";
import { showToast } from "@/lib/toast";
import { useI18n, useLang } from "@/lib/i18n";
import { DISC_ITEMS } from "@/lib/questions/disc";
import { ArrowLeft, ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "工作风格测评",
  progressLabel: "作答进度",
  choose: "选择更像你的那一个",
  next: "下一题",
  prev: "上一题",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有题目。",
};

const en: typeof zh = {
  back: "Back",
  title: "Workplace Behavior Style",
  progressLabel: "Progress",
  choose: "Choose the option more like you",
  next: "Next",
  prev: "Previous",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all questions.",
};

const ja: typeof zh = {
  back: "戻る",
  title: "職場の行動スタイル",
  progressLabel: "進捗",
  choose: "自分に近い方を選んでください",
  next: "次へ",
  prev: "前へ",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "すべての質問に回答してください。",
};

export default function DiscTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const [answers, setAnswers] = useState<Record<number, "left" | "right">>({});
  const [current, setCurrent] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const item = DISC_ITEMS[current];
  const text = (side: "left" | "right") => lang === "ja" ? (side === "left" ? item.leftJa : item.rightJa) : lang === "zh" ? (side === "left" ? item.leftZh : item.rightZh) : (side === "left" ? item.leftEn : item.rightEn);
  const answeredCount = Object.keys(answers).length;

  async function handleSubmit() {
    if (answeredCount !== DISC_ITEMS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const payload = DISC_ITEMS.map((q) => ({ itemId: q.id, side: answers[q.id] }));
    const res = await fetch("/api/assessment/disc", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload }),
    });
    if (res.ok) {
      router.push("/report/disc/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/disc" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-8 text-center">{t.title}</h1>
        <TestProgress answered={answeredCount} total={DISC_ITEMS.length} label={t.progressLabel} />

        <div className="mq-surface rounded-2xl p-6 md:p-8 mt-6">
          <div className="flex items-center justify-between mb-4">
            <span className="mq-index">{String(current + 1).padStart(2, "0")}</span>
            <span className="text-[10px] text-slate-500">{t.choose}</span>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {(["left", "right"] as const).map((side) => (
              <button
                key={side}
                onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: side }))}
                className={"text-left px-4 py-3 rounded-xl border text-sm transition-colors " + (answers[item.id] === side ? "border-indigo-500 bg-indigo-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}
              >
                {text(side)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 disabled:opacity-30 transition-colors">
            <ArrowLeft className="w-4 h-4" />{t.prev}
          </button>
          {current < DISC_ITEMS.length - 1 ? (
            <button onClick={() => setCurrent((c) => Math.min(DISC_ITEMS.length - 1, c + 1))} className="mq-primary-btn px-5 py-2.5">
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

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { showToast } from "@/lib/toast";
import TestProgress from "@/components/test-progress";
import { useI18n, useLang } from "@/lib/i18n";
import { createStorageStore } from "@/lib/local-storage";
import { LEARNING_STYLE_CATEGORIES, LEARNING_STYLE_ITEMS } from "@/lib/questions/learning-style";
import { learningStyleItemsJa, learningStyleItemsZh } from "@/lib/questions/learning-style-zh";
import { ArrowLeft, ArrowRight } from "lucide-react";

const answersStore = createStorageStore<Record<number, number>>("mindquest-learning-style-progress", (raw) => {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Record<number, number>;
    return parsed && Object.keys(parsed).length > 0 ? parsed : null;
  } catch {
    return null;
  }
});

const zh = {
  back: "返回",
  title: "感官学习风格",
  desc: "回想真正学进去的时刻作答。",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有题目。",
  scale: ["非常不符合", "不太符合", "一般", "比较符合", "非常符合"],
  progressLabel: "作答进度",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Sensory Learning Style",
  desc: "Think about the moments you truly learned.",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all items.",
  scale: ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
  progressLabel: "Progress",
};

const ja: typeof zh = {
  back: "テスト",
  title: "感覚学習スタイル",
  desc: "実際に学びが進んだ瞬間を思い出して答えてください。",
  submit: "送信して結果を見る",
  submitting: "送信中...",
  submitFailed: "すべての質問に答えてください。",
  scale: ["強く反対", "反対", "どちらでもない", "賛成", "強く賛成"],
  progressLabel: "回答進捗",
};

export default function LearningStyleTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [answers, setAnswers] = useState<Record<number, number>>(() => answersStore.get() || {});
  const [submitting, setSubmitting] = useState(false);

  function setAnswer(id: number, value: number) {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value };
      answersStore.write(next);
      return next;
    });
  }

  async function handleSubmit() {
    if (Object.keys(answers).length !== LEARNING_STYLE_ITEMS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const res = await fetch("/api/assessment/learning-style", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (res.ok) {
      answersStore.write(null);
      router.push("/report/learning-style/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/learning-style" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2 text-center">{t.title}</h1>
        <p className="text-base text-slate-400 mb-8 text-center">{t.desc}</p>
        <TestProgress answered={Object.keys(answers).length} total={LEARNING_STYLE_ITEMS.length} label={t.progressLabel} />
        <div className="space-y-6 mb-10">
          {LEARNING_STYLE_CATEGORIES.map((g) => (
            <section key={g.key} className="mq-surface rounded-2xl p-6">
              <h2 className="text-base font-semibold mb-5 text-center">{jaMode ? g.labelJa : zhMode ? g.labelZh : g.label}</h2>
              <div className="space-y-4">
                {LEARNING_STYLE_ITEMS.filter((item) => item.category === g.key).map((item, i) => (
                  <div key={item.id}>
                    <p className="text-base font-medium mb-3">{i + 1}. {jaMode ? learningStyleItemsJa[item.id] : zhMode ? learningStyleItemsZh[item.id] : item.text}</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {t.scale.map((label, idx) => {
                        const value = idx + 1;
                        return (
                          <button key={idx} onClick={() => setAnswer(item.id, value)} title={label} className={"flex-1 sm:flex-none min-w-[72px] px-3 py-2 rounded-lg border text-sm transition-colors " + (answers[item.id] === value ? "border-teal-500 bg-teal-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}>
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="sticky bottom-4 flex items-center justify-between rounded-xl mq-surface p-4">
          <button onClick={() => router.push("/assessment/learning-style")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-teal-500 text-white text-sm font-semibold hover:bg-teal-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}

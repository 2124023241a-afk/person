"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { showToast } from "@/lib/toast";
import TestGuide from "@/components/test-guide";
import TestProgress from "@/components/test-progress";
import QuestionNav from "@/components/question-nav";
import { useI18n, useLang } from "@/lib/i18n";
import { createStorageStore } from "@/lib/local-storage";
import { SJT_DOMAINS, SJT_SCENARIOS } from "@/lib/questions/sjt";
import { SJT_SCENARIOS_ZH } from "@/lib/questions/sjt-zh";
import { SJT_SCENARIOS_JA } from "@/lib/questions/sjt-ja";
import { ArrowLeft, ArrowRight } from "lucide-react";

const answersStore = createStorageStore<Record<number, number>>(
  "mindquest-sjt-progress",
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Record<number, number>;
      return parsed && Object.keys(parsed).length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }
);

const zh = {
  back: "返回",
  title: "工作情境判断",
  desc: "选择你在真实情境中最可能采取的做法。",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有情境。",
  guideTitle: "作答说明",
  guideItems: [
    "选择你最可能真正采取的做法，而不是“最正确”的做法。",
    "情境没有唯一标准答案，结果衡量当前行为倾向。",
  ],
  guideNote: "最佳答案基于典型工作情境的专家共识，用于学习与反思。",
  progressLabel: "作答进度",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Workplace Situational Judgment",
  desc: "Choose what you would most likely do in each real situation.",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all scenarios.",
  guideTitle: "How to Answer",
  guideItems: [
    "Choose what you would most likely do, not the most 'correct' option.",
    "There is no single right answer; results reflect current behavior tendencies.",
  ],
  guideNote: "Best answers follow expert consensus for typical work contexts and are meant for learning and reflection.",
  progressLabel: "Progress",
};

const ja: typeof zh = {
  back: "テスト",
  title: "職場の状況判断",
  desc: "実際の状況で、あなたが最もやりそうな行動を選んでください。",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "すべての状況に回答してください。",
  guideTitle: "回答のしかた",
  guideItems: [
    "最も「正しい」選択ではなく、実際にやりそうな行動を選びます。",
    "唯一の正解はなく、結果は現在の行動傾向を示します。",
  ],
  guideNote: "ベストアンサーは典型的な職場状況の専門家コンセンサスに基づき、学習と振り返りのためのものです。",
  progressLabel: "進捗",
};

export default function SjtTake() {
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
    if (Object.keys(answers).length !== SJT_SCENARIOS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const payload = SJT_SCENARIOS.map((s) => ({ scenarioId: s.id, option: answers[s.id] }));
    const res = await fetch("/api/assessment/sjt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: payload }),
    });
    if (res.ok) {
      answersStore.write(null);
      router.push("/report/sjt/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/sjt" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2 text-center">{t.title}</h1>
        <p className="text-base text-slate-400 mb-8 text-center">{t.desc}</p>

        <TestGuide title={t.guideTitle} items={t.guideItems} note={t.guideNote} />
        <TestProgress answered={Object.keys(answers).length} total={SJT_SCENARIOS.length} label={t.progressLabel} />
        <QuestionNav
          items={SJT_SCENARIOS.map((s) => ({ id: s.id, label: String(s.id) }))}
          answered={new Set(Object.keys(answers).map(Number))}
          onSelect={(id) => document.getElementById(`s-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
        />

        <div className="space-y-4 mb-10">
          {SJT_SCENARIOS.map((s, i) => {
            const zhS = SJT_SCENARIOS_ZH[i];
            const domain = SJT_DOMAINS.find((d) => d.key === s.domain);
            return (
              <section key={s.id} id={`s-${s.id}`} className="rounded-2xl border border-navy-800/50 bg-navy-900/70 p-5 scroll-mt-24">
                <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">{jaMode ? domain?.labelJa : zhMode ? domain?.labelZh : domain?.label}</span>
                <p className="text-base font-medium leading-relaxed mb-4">{i + 1}. {jaMode ? SJT_SCENARIOS_JA[i].situation : zhMode ? zhS.situation : s.situation}</p>
                <div className="space-y-2">
                  {(jaMode ? SJT_SCENARIOS_JA[i].options : zhMode ? zhS.options : s.options).map((opt, idx) => (
                    <button key={idx} onClick={() => setAnswer(s.id, idx)} className={"w-full text-left px-4 py-3.5 rounded-lg border text-sm transition-colors " + (answers[s.id] === idx ? "border-amber-500 bg-amber-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}>
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="sticky bottom-4 flex items-center justify-between rounded-xl mq-surface p-4">
          <button onClick={() => router.push("/assessment/sjt")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}

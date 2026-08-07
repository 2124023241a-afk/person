"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import { showToast } from "@/lib/toast";
import TestGuide from "@/components/test-guide";
import TestProgress from "@/components/test-progress";
import QuestionNav from "@/components/question-nav";
import { useI18n } from "@/lib/i18n";
import { createStorageStore } from "@/lib/local-storage";
import { RISK_DOMAINS, RISK_ITEMS } from "@/lib/questions/risk";
import { RISK_ITEMS_ZH } from "@/lib/questions/risk-zh";
import { ArrowLeft, ArrowRight } from "lucide-react";

const answersStore = createStorageStore<Record<number, number>>(
  "mindquest-risk-progress",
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
  title: "多领域风险态度",
  desc: "按真实生活中的第一反应作答。",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有题目。",
  scale: ["非常不可能", "不太可能", "可能", "很可能", "非常可能"],
  guideTitle: "作答说明",
  guideItems: ["评估你实际采取该行为的可能性。", "不同领域分开看，财务保守并不代表社交也保守。"],
  guideNote: "条目为 DOSPERT 构念的原创改编，用于自我认识，不构成投资或健康建议。",
  progressLabel: "作答进度",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Multi-Domain Risk Attitude",
  desc: "Answer with your real first reaction.",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all items.",
  scale: ["Very unlikely", "Unlikely", "Possible", "Likely", "Very likely"],
  guideTitle: "How to Answer",
  guideItems: ["Rate how likely you would actually engage in the behavior.", "Domains are separate: financial caution does not mean social caution."],
  guideNote: "Items are original adaptations of DOSPERT constructs for self-awareness, not investment or health advice.",
  progressLabel: "Progress",
};

export default function RiskTake() {
  const router = useRouter();
  const t = useI18n(zh, en);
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
    if (Object.keys(answers).length !== RISK_ITEMS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const res = await fetch("/api/assessment/risk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (res.ok) {
      answersStore.write(null);
      router.push("/report/risk/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/risk" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2 text-center">{t.title}</h1>
        <p className="text-base text-slate-400 mb-8 text-center">{t.desc}</p>
        <TestGuide title={t.guideTitle} items={t.guideItems} note={t.guideNote} />
        <TestProgress answered={Object.keys(answers).length} total={RISK_ITEMS.length} label={t.progressLabel} />
        <QuestionNav
          items={RISK_ITEMS.map((item) => ({ id: item.id, label: String(item.id) }))}
          answered={new Set(Object.keys(answers).map(Number))}
          onSelect={(id) => document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
        />

        <div className="space-y-6 mb-10">
          {RISK_DOMAINS.map((g) => (
            <section key={g.key} className="mq-surface rounded-2xl p-6">
              <h2 className="text-base font-semibold mb-5 text-center">{zhMode ? g.labelZh : g.label}</h2>
              <div className="space-y-4">
                {RISK_ITEMS.filter((item) => item.domain === g.key).map((item, i) => (
                  <div key={item.id} id={`q-${item.id}`} className="scroll-mt-24">
                    <p className="text-base font-medium mb-3">{i + 1}. {zhMode ? RISK_ITEMS_ZH[item.id] : item.text}</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {t.scale.map((label, idx) => {
                        const value = idx + 1;
                        return (
                          <button key={idx} onClick={() => setAnswer(item.id, value)} title={label} className={"flex-1 sm:flex-none min-w-[72px] px-3 py-2 rounded-lg border text-sm transition-colors " + (answers[item.id] === value ? "border-orange-500 bg-orange-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}>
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
          <button onClick={() => router.push("/assessment/risk")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}

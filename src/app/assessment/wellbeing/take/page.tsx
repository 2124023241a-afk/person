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
import { WELLBEING_GROUPS, WELLBEING_ITEMS } from "@/lib/questions/wellbeing";
import { WELLBEING_ITEMS_ZH } from "@/lib/questions/wellbeing-zh";
import { WELLBEING_ITEMS_JA } from "@/lib/questions/wellbeing-ja";
import { ArrowLeft, ArrowRight } from "lucide-react";

const answersStore = createStorageStore<Record<number, number>>(
  "mindquest-wellbeing-progress",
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
  title: "压力与生活质量档案",
  desc: "按真实感受作答，没有对错。",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有题目。",
  freq0: ["从不", "几乎从不", "有时", "经常", "总是"],
  agree: ["非常不同意", "不同意", "有点不同意", "中立", "有点同意", "同意", "非常同意"],
  freq1: ["几乎没有", "有一点", "中等", "较多", "非常多"],
  guideTitle: "作答说明",
  guideItems: [
    "按过去一个月（压力）和过去两周（情绪）的真实感受作答。",
    "没有对错，第一直觉通常最接近真实状态。",
  ],
  guideNote: "条目为 PSS-10、SWLS、MLQ 与 PANAS 构念的原创改编；参考区间来自公开文献。",
  progressLabel: "作答进度",
  attentionBadge: "注意力校验",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Stress & Wellbeing Profile",
  desc: "Answer honestly; there are no right or wrong answers.",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all items.",
  freq0: ["Never", "Almost never", "Sometimes", "Fairly often", "Very often"],
  agree: ["Strongly disagree", "Disagree", "Slightly disagree", "Neutral", "Slightly agree", "Agree", "Strongly agree"],
  freq1: ["Rarely", "Slightly", "Moderately", "Quite a bit", "Extremely"],
  guideTitle: "How to Answer",
  guideItems: [
    "Answer for the last month (stress) and the past two weeks (emotion).",
    "There are no right answers; your first instinct is usually closest to your real state.",
  ],
  guideNote: "Items are original adaptations of PSS-10, SWLS, MLQ, and PANAS constructs; reference ranges follow published literature.",
  progressLabel: "Progress",
  attentionBadge: "Attention Check",
};

const ja: typeof zh = {
  back: "テスト",
  title: "ストレスとウェルビーイング",
  desc: "自分の実際の感覚で回答してください。",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "すべての項目に回答してください。",
  freq0: ["まったくない", "ほとんどない", "ときどき", "よくある", "いつも"],
  agree: ["強く反対", "反対", "やや反対", "どちらでもない", "やや同意", "同意", "強く同意"],
  freq1: ["ほとんどない", "少し", "中程度", "かなり", "非常に"],
  guideTitle: "回答のしかた",
  guideItems: [
    "この1か月（ストレス）とこの2週間（感情）の実際の感覚で答えます。",
    "正解はなく、最初の直感が実際の状態に最も近いことが多いです。",
  ],
  guideNote: "項目はPSS-10、SWLS、MLQ、PANASの構成概念のオリジナル改変です。参考範囲は公開文献に基づきます。",
  progressLabel: "進捗",
  attentionBadge: "注意確認",
};

function scaleLabels(scale: string, t: typeof zh): string[] {
  if (scale === "freq0-4") return t.freq0;
  if (scale === "agree1-7") return t.agree;
  return t.freq1;
}

export default function WellbeingTake() {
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
    if (Object.keys(answers).length !== WELLBEING_ITEMS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const res = await fetch("/api/assessment/wellbeing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (res.ok) {
      answersStore.write(null);
      router.push("/report/wellbeing/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/wellbeing" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2 text-center">{t.title}</h1>
        <p className="text-base text-slate-400 mb-8 text-center">{t.desc}</p>

        <TestGuide title={t.guideTitle} items={t.guideItems} note={t.guideNote} />
        <TestProgress answered={Object.keys(answers).length} total={WELLBEING_ITEMS.length} label={t.progressLabel} />
        <QuestionNav
          items={WELLBEING_ITEMS.map((item) => ({ id: item.id, label: String(item.id) }))}
          answered={new Set(Object.keys(answers).map(Number))}
          onSelect={(id) => document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
        />

        <div className="space-y-6 mb-10">
          {WELLBEING_GROUPS.map((g) => (
            <section key={g.key} className="mq-surface rounded-2xl p-6">
              <h2 className="text-base font-semibold mb-1 text-center">{jaMode ? g.labelJa : zhMode ? g.labelZh : g.label}</h2>
              <p className="text-sm text-slate-500 mb-5 text-center">{jaMode ? g.descJa : zhMode ? g.descZh : g.desc}</p>
              <div className="space-y-4">
                {WELLBEING_ITEMS.filter((item) => item.group === g.key).map((item, i) => {
                  const labels = scaleLabels(item.scale, t);
                  return (
                    <div key={item.id} id={`q-${item.id}`} className="scroll-mt-24">
                      {item.attentionCheck && (
                        <span className="inline-block text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider mb-2">{t.attentionBadge}</span>
                      )}
                      <p className="text-base font-medium mb-3">{i + 1}. {jaMode ? WELLBEING_ITEMS_JA[item.id] : zhMode ? WELLBEING_ITEMS_ZH[item.id] : item.text}</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {labels.map((label, idx) => {
                          const value = item.scale === "freq0-4" ? idx : idx + 1;
                          return (
                            <button key={idx} onClick={() => setAnswer(item.id, value)} title={label} className={"flex-1 sm:flex-none min-w-[72px] px-3 py-2 rounded-lg border text-sm transition-colors " + (answers[item.id] === value ? "border-rose-500 bg-rose-500/10 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500")}>
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="sticky bottom-4 flex items-center justify-between rounded-xl mq-surface p-4">
          <button onClick={() => router.push("/assessment/wellbeing")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-rose-500 text-white text-sm font-semibold hover:bg-rose-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}

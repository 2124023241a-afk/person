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
import { INTERPERSONAL_ITEMS } from "@/lib/questions/interpersonal";
import { INTERPERSONAL_ITEMS_ZH } from "@/lib/questions/interpersonal-zh";
import { INTERPERSONAL_ITEMS_JA } from "@/lib/questions/interpersonal-ja";
import { ArrowLeft, ArrowRight } from "lucide-react";

const answersStore = createStorageStore<Record<number, number>>(
  "mindquest-interpersonal-progress",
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
  title: "人际与协作档案",
  desc: "按真实习惯作答，冲突风格没有好坏。",
  empathy: "共情",
  conflict: "冲突风格",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "请完成所有题目。",
  scale: ["非常不同意", "不同意", "一般", "同意", "非常同意"],
  guideTitle: "作答说明",
  guideItems: [
    "按真实习惯作答，而不是想象自己“应该”怎么做。",
    "共情多维、冲突风格情境化，结果没有好坏。",
  ],
  guideNote: "条目为 IRI 与 TKI 构念的原创改编；解释参考共情与人际冲突模式文献。",
  progressLabel: "作答进度",
  attention: "注意力校验",
  attentionBadge: "注意力校验",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Interpersonal & Collaboration Profile",
  desc: "Answer by your real habits; conflict styles are not good or bad.",
  empathy: "Empathy",
  conflict: "Conflict Styles",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Please complete all items.",
  scale: ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
  guideTitle: "How to Answer",
  guideItems: [
    "Answer by your real habits, not how you think you should act.",
    "Empathy is multi-dimensional and conflict styles are situational; there is no good or bad.",
  ],
  guideNote: "Items are original adaptations of IRI and TKI constructs; interpretation follows the empathy and conflict-mode literature.",
  progressLabel: "Progress",
  attention: "Attention Checks",
  attentionBadge: "Attention Check",
};

const ja: typeof zh = {
  back: "テスト",
  title: "対人とコラボレーションプロフィール",
  desc: "実際の習慣で回答してください。対立スタイルに良い悪いはありません。",
  empathy: "共感",
  conflict: "コンフリクトスタイル",
  attention: "注意確認",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "すべての項目に回答してください。",
  scale: ["強く反対", "反対", "どちらでもない", "同意", "強く同意"],
  guideTitle: "回答のしかた",
  guideItems: [
    "「あるべき姿」ではなく、実際の習慣で答えます。",
    "共感は多次元で、対立スタイルは状況依存的。良い悪いはありません。",
  ],
  guideNote: "項目はIRIとTKIの構成概念のオリジナル改変です。解釈は共感と対立モードの文献に基づきます。",
  progressLabel: "進捗",
  attentionBadge: "注意確認",
};

export default function InterpersonalTake() {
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
    if (Object.keys(answers).length !== INTERPERSONAL_ITEMS.length) {
      showToast(t.submitFailed, "error");
      return;
    }
    setSubmitting(true);
    const res = await fetch("/api/assessment/interpersonal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    if (res.ok) {
      answersStore.write(null);
      router.push("/report/interpersonal/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/interpersonal" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2 text-center">{t.title}</h1>
        <p className="text-base text-slate-400 mb-8 text-center">{t.desc}</p>

        <TestGuide title={t.guideTitle} items={t.guideItems} note={t.guideNote} />
        <TestProgress answered={Object.keys(answers).length} total={INTERPERSONAL_ITEMS.length} label={t.progressLabel} />
        <QuestionNav
          items={INTERPERSONAL_ITEMS.map((item) => ({ id: item.id, label: String(item.id) }))}
          answered={new Set(Object.keys(answers).map(Number))}
          onSelect={(id) => document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
        />

        {(["empathy", "conflict", "attention"] as const).map((group) => (
          <section key={group} className="mb-10">
            <h2 className="text-base font-semibold mb-5 text-center">{group === "empathy" ? t.empathy : group === "conflict" ? t.conflict : t.attention}</h2>
            <div className="space-y-4">
              {INTERPERSONAL_ITEMS.filter((item) => item.group === group).map((item, i) => (
                <div key={item.id} id={`q-${item.id}`} className="rounded-2xl border border-navy-800/50 bg-navy-900/70 p-5 scroll-mt-24">
                  {item.attentionCheck && (
                    <span className="inline-block text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider mb-2">{t.attentionBadge}</span>
                  )}
                  <p className="text-base font-medium mb-3">{i + 1}. {jaMode ? INTERPERSONAL_ITEMS_JA[item.id] : zhMode ? INTERPERSONAL_ITEMS_ZH[item.id] : item.text}</p>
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

        <div className="sticky bottom-4 flex items-center justify-between rounded-xl mq-surface p-4">
          <button onClick={() => router.push("/assessment/interpersonal")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-teal-500 text-white text-sm font-semibold hover:bg-teal-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}

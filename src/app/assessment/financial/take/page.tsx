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
import { FINANCIAL_FIELDS, FINANCIAL_GROUPS } from "@/lib/questions/financial";
import { FINANCIAL_FIELDS_JA, FINANCIAL_GROUPS_JA } from "@/lib/questions/financial-ja";
import { ArrowLeft, ArrowRight } from "lucide-react";

const formStore = createStorageStore<Record<string, string>>(
  "mindquest-financial-progress",
  (raw) => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Record<string, string>;
      return parsed && Object.keys(parsed).length > 0 ? parsed : null;
    } catch {
      return null;
    }
  }
);

const zh = {
  back: "返回",
  title: "财务健康画像",
  desc: "按最近 3-6 个月的真实情况填写，数字越准确，参考价值越高。",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "提交失败，请检查输入。",
  scaleHint: "1 = 很弱，5 = 很好",
  scaleLabels: ["很弱", "较弱", "一般", "良好", "很好"],
  guideTitle: "作答说明",
  guideItems: [
    "按最近 3-6 个月的平均情况填写，尽量用数字而不是感受。",
    "应急缓冲、现金流、保障与长期积累会对照常见财务健康建议计分。",
  ],
  guideNote: "分数为基准计算，不是理财建议；数字越真实，参考价值越高。",
  progressLabel: "作答进度",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Financial Health Profile",
  desc: "Answer based on your last 3-6 months. Accurate numbers make the benchmarks more useful.",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Failed to submit. Check your inputs.",
  scaleHint: "1 = very weak, 5 = excellent",
  scaleLabels: ["Very weak", "Weak", "Average", "Good", "Excellent"],
  guideTitle: "How to Answer",
  guideItems: [
    "Use averages from the last 3-6 months and prefer numbers over feelings.",
    "Buffer, cashflow, protection, and progress are scored against common financial-health reference ranges.",
  ],
  guideNote: "Scores are benchmark calculations, not financial advice; honest numbers make the reference more useful.",
  progressLabel: "Progress",
};

const ja: typeof zh = {
  back: "テスト",
  title: "ファイナンシャルヘルスプロフィール",
  desc: "直近3〜6ヶ月の実際の状況で回答してください。",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "送信に失敗しました。入力を確認してください。",
  scaleHint: "1 = とても弱い、5 = とても良い",
  scaleLabels: ["とても弱い", "弱い", "普通", "良い", "とても良い"],
  guideTitle: "回答のしかた",
  guideItems: [
    "直近3〜6ヶ月の平均で回答し、感覚より数字を優先してください。",
    "緊急余力・キャッシュフロー・保障・長期的な資産形成を基準に照らして採点します。",
  ],
  guideNote: "スコアは基準計算であり、資産運用の助言ではありません。",
  progressLabel: "進捗",
};

export default function FinancialTake() {
  const router = useRouter();
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [values, setValues] = useState<Record<string, string>>(() => formStore.get() || {});
  const [submitting, setSubmitting] = useState(false);

  function setValue(key: string, value: string) {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      formStore.write(next);
      return next;
    });
  }

  async function handleSubmit() {
    setSubmitting(true);
    const payload: Record<string, number> = {};
    for (const f of FINANCIAL_FIELDS) {
      payload[f.key] = f.type === "scale" ? Number(values[f.key] || 3) : Number(values[f.key] || 0);
    }
    const res = await fetch("/api/assessment/financial", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      formStore.write(null);
      router.push("/report/financial/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/financial" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2 text-center">{t.title}</h1>
        <p className="text-base text-slate-400 mb-8 text-center">{t.desc}</p>

        <TestGuide title={t.guideTitle} items={t.guideItems} note={t.guideNote} />
        <TestProgress answered={Object.keys(values).length} total={FINANCIAL_FIELDS.length} label={t.progressLabel} />
        <QuestionNav
          items={FINANCIAL_FIELDS.map((f, idx) => ({ id: idx + 1, label: String(idx + 1) }))}
          answered={new Set(FINANCIAL_FIELDS.map((f, idx) => (values[f.key] !== undefined ? idx + 1 : -1)).filter((n) => n > 0))}
          onSelect={(id) => document.getElementById(`field-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
        />

        <div className="space-y-6 mb-10">
          {FINANCIAL_GROUPS.map((g) => (
            <section key={g.key} className="mq-surface rounded-xl p-6">
              <h2 className="text-base font-semibold mb-5 text-center">{jaMode ? FINANCIAL_GROUPS_JA[g.key] : zhMode ? g.zh : g.en}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FINANCIAL_FIELDS.filter((f) => f.group === g.key).map((f) => (
                  <div key={f.key} id={`field-${FINANCIAL_FIELDS.findIndex((x) => x.key === f.key) + 1}`} className="scroll-mt-24">
                    <label className="block text-sm text-slate-300 mb-2">{jaMode ? FINANCIAL_FIELDS_JA[f.key].label : zhMode ? f.labelZh : f.labelEn}</label>
                    {f.type === "scale" ? (
                      <div className="flex flex-wrap justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            type="button"
                            onClick={() => setValue(f.key, String(score))}
                            title={(t.scaleLabels as string[])[score - 1]}
                            className={"flex-1 sm:flex-none min-w-[56px] h-10 rounded-lg border text-sm font-medium transition-colors " + (values[f.key] === String(score) ? "border-emerald-500 bg-emerald-500/15 text-emerald-400" : "border-slate-700 text-slate-500 hover:border-slate-500")}
                          >
                            {score}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={values[f.key] || ""}
                          onChange={(e) => setValue(f.key, e.target.value)}
                          min={f.min}
                          max={f.max}
                          step={f.step || 1}
                          placeholder="0"
                          className="w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-base focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                        {f.unitEn && <span className="text-xs text-slate-500 shrink-0">{jaMode ? FINANCIAL_FIELDS_JA[f.key].unit : zhMode ? f.unitZh : f.unitEn}</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {g.key === "cashflow" && <p className="text-xs text-slate-600 mt-4 text-center">{t.scaleHint}</p>}
            </section>
          ))}
        </div>

        <div className="sticky bottom-4 flex items-center justify-between rounded-xl mq-surface p-4">
          <button onClick={() => router.push("/assessment/financial")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}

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
import { LIFESTYLE_FIELDS_JA, LIFESTYLE_GROUPS_JA } from "@/lib/questions/lifestyle-ja";
import { ArrowLeft, ArrowRight } from "lucide-react";

const formStore = createStorageStore<Record<string, string>>(
  "mindquest-lifestyle-progress",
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

type FieldType = "number" | "scale";

interface FieldDef {
  key: string;
  labelEn: string;
  labelZh: string;
  unitEn?: string;
  unitZh?: string;
  type: FieldType;
  min?: number;
  max?: number;
  step?: number;
  group: "sleep" | "activity" | "recovery" | "load";
}

const FIELDS: FieldDef[] = [
  { key: "sleepHours", labelEn: "Average sleep per night", labelZh: "平均每晚睡眠", unitEn: "hours", unitZh: "小时", type: "number", min: 0, max: 16, step: 0.5, group: "sleep" },
  { key: "sleepQuality", labelEn: "Sleep quality", labelZh: "睡眠质量", type: "scale", group: "sleep" },
  { key: "sleepRegular", labelEn: "Sleep schedule regularity", labelZh: "作息规律程度", type: "scale", group: "sleep" },
  { key: "exerciseDays", labelEn: "Exercise days per week", labelZh: "每周运动天数", unitEn: "days", unitZh: "天", type: "number", min: 0, max: 7, group: "activity" },
  { key: "moderateMinutes", labelEn: "Moderate exercise per week", labelZh: "每周中等强度运动", unitEn: "minutes", unitZh: "分钟", type: "number", min: 0, max: 900, group: "activity" },
  { key: "vigorousMinutes", labelEn: "Vigorous exercise per week", labelZh: "每周高强度运动", unitEn: "minutes", unitZh: "分钟", type: "number", min: 0, max: 900, group: "activity" },
  { key: "stepsPerDay", labelEn: "Average daily steps", labelZh: "平均每日步数", unitEn: "steps", unitZh: "步", type: "number", min: 0, max: 30000, group: "activity" },
  { key: "sedentaryHours", labelEn: "Sedentary time per day", labelZh: "每天久坐时间", unitEn: "hours", unitZh: "小时", type: "number", min: 0, max: 20, step: 0.5, group: "activity" },
  { key: "stressDays", labelEn: "Stressful days per week", labelZh: "每周感到高压力天数", unitEn: "days", unitZh: "天", type: "number", min: 0, max: 7, group: "recovery" },
  { key: "recoveryQuality", labelEn: "Recovery quality after rest", labelZh: "休息后的恢复质量", type: "scale", group: "recovery" },
  { key: "restBreaks", labelEn: "Rest breaks per day", labelZh: "每天休息次数", unitEn: "breaks", unitZh: "次", type: "number", min: 0, max: 10, group: "recovery" },
  { key: "energyAfterWork", labelEn: "Energy after work", labelZh: "下班后的精力水平", type: "scale", group: "recovery" },
  { key: "workHours", labelEn: "Work / study hours per week", labelZh: "每周工作或学习时长", unitEn: "hours", unitZh: "小时", type: "number", min: 0, max: 120, group: "load" },
  { key: "screenHours", labelEn: "Screen time per day", labelZh: "每天屏幕使用时间", unitEn: "hours", unitZh: "小时", type: "number", min: 0, max: 20, step: 0.5, group: "load" },
  { key: "pressureLevel", labelEn: "Current pressure level", labelZh: "当前压力程度", type: "scale", group: "load" },
];

const GROUPS = [
  { key: "sleep", en: "Sleep", zh: "睡眠" },
  { key: "activity", en: "Activity", zh: "活动" },
  { key: "recovery", en: "Recovery", zh: "恢复" },
  { key: "load", en: "Load", zh: "负荷" },
] as const;

const zh = {
  back: "返回",
  title: "精力与生活方式档案",
  desc: "按最近 2-4 周的真实情况填写，数字越准确，参考价值越高。",
  submit: "提交并查看报告",
  submitting: "提交中...",
  submitFailed: "提交失败，请检查输入。",
  scaleHint: "1 = 很差，5 = 很好",
  scaleLabels: ["很差", "较差", "一般", "良好", "很好"],
  guideTitle: "作答说明",
  guideItems: [
    "按最近 2-4 周的平均情况填写，尽量用数字而不是感觉。",
    "睡眠、活动、恢复与负荷会对照 WHO 等公开参考标准计分。",
  ],
  guideNote: "分数为基准计算，不是临床评估；数字越真实，参考价值越高。",
  progressLabel: "作答进度",
};

const en: typeof zh = {
  back: "Assessment",
  title: "Energy & Lifestyle Profile",
  desc: "Answer based on your last 2-4 weeks. Accurate numbers make the benchmarks more useful.",
  submit: "Submit & See Report",
  submitting: "Submitting...",
  submitFailed: "Failed to submit. Check your inputs.",
  scaleHint: "1 = very poor, 5 = excellent",
  scaleLabels: ["Very poor", "Poor", "Average", "Good", "Excellent"],
  guideTitle: "How to Answer",
  guideItems: [
    "Use averages from the last 2-4 weeks and prefer numbers over feelings.",
    "Sleep, activity, recovery, and load are scored against WHO and public reference standards.",
  ],
  guideNote: "Scores are benchmark calculations, not clinical assessment; honest numbers make the reference more useful.",
  progressLabel: "Progress",
};

const ja: typeof zh = {
  back: "テスト",
  title: "エネルギーとライフスタイル",
  desc: "この2〜4週間の平均で回答してください。数字が正確なほど参考価値が高まります。",
  submit: "送信してレポートを見る",
  submitting: "送信中...",
  submitFailed: "送信に失敗しました。入力を確認してください。",
  scaleHint: "1 = とても悪い、5 = とても良い",
  scaleLabels: ["とても悪い", "悪い", "普通", "良い", "とても良い"],
  guideTitle: "回答のしかた",
  guideItems: [
    "この2〜4週間の平均で回答し、感覚より数字を優先してください。",
    "睡眠・活動・回復・負荷はWHOなどの公開基準と照らし合わせて採点されます。",
  ],
  guideNote: "スコアは基準ベースの計算であり、臨床評価ではありません。",
  progressLabel: "進捗",
};

export default function LifestyleTake() {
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
    for (const f of FIELDS) {
      payload[f.key] = f.type === "scale" ? Number(values[f.key] || 3) : Number(values[f.key] || 0);
    }
    const res = await fetch("/api/assessment/lifestyle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      formStore.write(null);
      router.push("/report/lifestyle/latest");
    } else {
      showToast(t.submitFailed, "error");
    }
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessment/lifestyle" backLabel={t.back} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold mb-2 text-center">{t.title}</h1>
        <p className="text-base text-slate-400 mb-8 text-center">{t.desc}</p>

        <TestGuide title={t.guideTitle} items={t.guideItems} note={t.guideNote} />
        <TestProgress answered={Object.keys(values).length} total={FIELDS.length} label={t.progressLabel} />
        <QuestionNav
          items={FIELDS.map((f, idx) => ({ id: idx + 1, label: String(idx + 1) }))}
          answered={new Set(FIELDS.map((f, idx) => (values[f.key] !== undefined ? idx + 1 : -1)).filter((n) => n > 0))}
          onSelect={(id) => document.getElementById(`field-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
        />

        <div className="space-y-6 mb-10">
          {GROUPS.map((g) => (
            <section key={g.key} className="mq-surface rounded-xl p-6">
              <h2 className="text-base font-semibold mb-5 text-center">{jaMode ? LIFESTYLE_GROUPS_JA[g.key] : zhMode ? g.zh : g.en}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FIELDS.filter((f) => f.group === g.key).map((f) => (
                  <div key={f.key} id={`field-${FIELDS.findIndex((x) => x.key === f.key) + 1}`} className="scroll-mt-24">
                    <label className="block text-sm text-slate-300 mb-2">{jaMode ? LIFESTYLE_FIELDS_JA[f.key].label : zhMode ? f.labelZh : f.labelEn}</label>
                    {f.type === "scale" ? (
                      <div className="flex flex-wrap justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            type="button"
                            onClick={() => setValue(f.key, String(score))}
                            title={(t.scaleLabels as string[])[score - 1]}
                            className={"flex-1 sm:flex-none min-w-[56px] h-10 rounded-lg border text-sm font-medium transition-colors " + (values[f.key] === String(score) ? "border-sky-500 bg-sky-500/15 text-sky-400" : "border-slate-700 text-slate-500 hover:border-slate-500")}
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
                          className="w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-base focus:outline-none focus:border-sky-500 transition-colors"
                        />
                        {f.unitEn && <span className="text-xs text-slate-500 shrink-0">{jaMode ? LIFESTYLE_FIELDS_JA[f.key].unit : zhMode ? f.unitZh : f.unitEn}</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {g.key === "activity" && <p className="text-xs text-slate-600 mt-4 text-center">{t.scaleHint}</p>}
            </section>
          ))}
        </div>

        <div className="sticky bottom-4 flex items-center justify-between rounded-xl mq-surface p-4">
          <button onClick={() => router.push("/assessment/lifestyle")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"><ArrowLeft className="w-4 h-4" />{t.back}</button>
          <button onClick={handleSubmit} disabled={submitting} className="inline-flex items-center gap-1.5 px-6 py-3 rounded-lg bg-sky-500 text-white text-sm font-semibold hover:bg-sky-400 disabled:opacity-50 transition-colors">{submitting ? t.submitting : t.submit}<ArrowRight className="w-4 h-4" /></button>
        </div>
      </main>
    </div>
  );
}

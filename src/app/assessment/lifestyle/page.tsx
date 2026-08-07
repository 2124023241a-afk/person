"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { LIFESTYLE_INFO } from "@/lib/assessment-info";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "精力与生活方式档案",
  sub: "用可对标的现实指标量化睡眠、活动、恢复与负荷，并对照公开参考标准给出结论。",
  dims: "4 项量化维度",
  meta1: "15 项数字输入，约 4 分钟。",
  meta2: "按最近 2-4 周的真实情况填写，参考 WHO 等公开指南计算分数。",
  start: "开始评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Energy & Lifestyle Profile",
  sub: "Quantify sleep, activity, recovery, and load with benchmarkable real-world metrics, scored against published reference standards.",
  dims: "4 Quantitative Dimensions",
  meta1: "15 numeric inputs. Approximately 4 minutes.",
  meta2: "Answer based on your last 2-4 weeks. Scores follow WHO and public-health reference ranges.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "エネルギーとライフスタイル",
  sub: "睡眠・活動・回復・負荷を実用的な現実指標で定量化し、公開の参考基準と照らし合わせます。",
  dims: "4つの定量指標",
  meta1: "15項目の数値入力。約4分。",
  meta2: "この2〜4週間の実際で回答してください。WHOなどの公開ガイドラインに基づいて採点します。",
  start: "評価を始める",
};

const dims = [
  { key: "sleep", en: "Sleep", zh: "睡眠", ja: "睡眠" },
  { key: "activity", en: "Activity", zh: "活动", ja: "活動" },
  { key: "recovery", en: "Recovery", zh: "恢复", ja: "回復" },
  { key: "load", en: "Load", zh: "负荷", ja: "負荷" },
];

export default function LifestyleIntro() {
  const t = useI18n(zh, en, ja);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3 text-center">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-base text-center">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="grid grid-cols-2 gap-3">
            {dims.map((d) => (
              <div key={d.key} className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                <span className="font-medium text-slate-100">{jaMode ? d.ja : zhMode ? d.zh : d.en}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2 text-center">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={LIFESTYLE_INFO} />
        <div className="flex justify-center"><Link href="/assessment/lifestyle/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-500 text-white text-sm font-semibold hover:bg-sky-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

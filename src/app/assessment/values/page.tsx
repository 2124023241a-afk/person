"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { VALUES_INFO } from "@/lib/assessment-info";
import { valueDimensions } from "@/lib/questions/values";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "价值观与动机测评",
  sub: "基于施瓦茨基本价值观理论，识别驱动你决策与行动的 10 类价值取向。",
  dims: "10 类价值取向",
  meta1: "40 道陈述题，约 8 分钟。",
  meta2: "凭第一直觉作答：没有对错，只有优先级。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Values & Motivation Assessment",
  sub: "Based on Schwartz's theory of basic values, identify the 10 value types that drive your decisions and actions.",
  dims: "The 10 Value Types",
  meta1: "40 statements. Approximately 8 minutes.",
  meta2: "Answer with your first instinct - there are no right answers, only priorities.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "価値観・動機検査",
  sub: "シュワルツの基本的価値理論に基づき、あなたの決断と行動を動かす10の価値タイプを特定します。",
  dims: "10の価値タイプ",
  meta1: "40のステートメント。所要時間は約8分。",
  meta2: "最初の直感で回答してください。正解はなく、優先順位があるだけです。",
  start: "検査を開始",
};

export default function ValuesIntro() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const dims = valueDimensions.map((d) => ({ key: d.key, main: jaMode ? d.labelJa : zhMode ? d.labelZh : d.label, sub: jaMode ? "" : zhMode ? d.label : d.labelZh }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="grid grid-cols-2 gap-3">
            {dims.map((d) => (
              <div key={d.key} className="flex items-start gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span>{d.sub && <span className="text-slate-400 ml-2 text-xs">{d.sub}</span>}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={VALUES_INFO} />
        <Link href="/assessment/values/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-pink-500 text-white text-sm font-semibold hover:bg-pink-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

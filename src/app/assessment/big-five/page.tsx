"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { BIG_FIVE_INFO } from "@/lib/assessment-info";
import { bigFiveDimensions } from "@/lib/questions/big-five";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "Big Five 大五人格测评",
  sub: "基于 OCEAN 模型，心理学界研究最广泛的人格框架之一。",
  dims: "测量维度",
  meta1: "52 道陈述题，约 10-12 分钟。",
  meta2: "用 5 点量表如实回答。没有对错之分。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Big Five Personality Assessment",
  sub: "Based on the OCEAN model, one of the most widely researched personality frameworks in psychology.",
  dims: "Dimensions Measured",
  meta1: "52 statements. Approximately 10-12 minutes.",
  meta2: "Rate each statement honestly on a 5-point scale. There are no right or wrong answers.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "ビッグファイブ性格検査",
  sub: "OCEANモデルに基づく、心理学で最も広く研究されている性格フレームワークの一つです。",
  dims: "測定する次元",
  meta1: "52のステートメント。所要時間は約10〜12分。",
  meta2: "5段階で正直に回答してください。正解・不正解はありません。",
  start: "検査を開始",
};

export default function BigFiveIntro() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const dims = bigFiveDimensions.map(d => ({ key: d.key, main: jaMode ? d.labelJa : zhMode ? d.labelZh : d.label, sub: jaMode ? "" : zhMode ? d.label : d.labelZh }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="space-y-3">
            {dims.map(d => (
              <div key={d.key} className="flex items-start gap-3 text-sm">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span>{d.sub && <span className="text-slate-400 ml-2 text-xs">{d.sub}</span>}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={BIG_FIVE_INFO} />
        <Link href="/assessment/big-five/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

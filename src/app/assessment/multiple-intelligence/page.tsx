"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { MI_INFO } from "@/lib/assessment-info";
import { miDimensions } from "@/lib/questions/multiple-intelligence";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "多元智能测评",
  sub: "基于 Howard Gardner 的理论，识别八种不同的智力潜能。",
  dims: "8 个维度",
  meta1: "40 道陈述题，约 8 分钟。",
  meta2: "如实评价每句话对你的符合程度，以获得最准确的结果。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Multiple Intelligences Assessment",
  sub: "Howard Gardner's theory identifies eight distinct intellectual capacities.",
  dims: "The 8 Dimensions",
  meta1: "40 statements. Approximately 8 minutes.",
  meta2: "Rate each statement on how well it describes you. Be honest for the most accurate results.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "多重知能検査",
  sub: "ハワード・ガードナーの理論に基づき、8つの異なる知能の可能性を識別します。",
  dims: "8つの次元",
  meta1: "40のステートメント。所要時間は約8分。",
  meta2: "各ステートメントが自分にどの程度当てはまるかを正直に評価してください。",
  start: "検査を開始",
};

export default function MIIntro() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const dims = miDimensions.map(d => ({ key: d.key, main: jaMode ? d.labelJa : zhMode ? d.labelZh : d.label, sub: jaMode ? "" : zhMode ? d.label : d.labelZh }));

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4">{t.dims}</h2>
          <div className="grid grid-cols-2 gap-3">
            {dims.map(d => (
              <div key={d.key} className="flex items-start gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span>{d.sub && <span className="text-slate-400 ml-2 text-xs">{d.sub}</span>}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={MI_INFO} />
        <Link href="/assessment/multiple-intelligence/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

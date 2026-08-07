"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { CAPABILITY_INFO } from "@/lib/assessment-info";
import { capabilityDimensions } from "@/lib/questions/capability";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "综合能力档案",
  sub: "把身体与运动、语言与沟通、工作与执行能力放在同一份档案里量化。",
  dims: "11 项日常能力",
  meta1: "33 道自评题 + 可选身体基线，约 8 分钟。",
  meta2: "按最近一个月内的真实表现作答。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Capability Profile",
  sub: "Quantify body & athletic, language & communication, and work & execution capabilities in one profile.",
  dims: "11 Everyday Capabilities",
  meta1: "33 self-report items plus optional body baseline. Approximately 8 minutes.",
  meta2: "Answer based on your real performance over the last month.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "総合能力プロフィール",
  sub: "身体・運動、言語・コミュニケーション、仕事・遂行の能力を1つのプロフィールで定量化します。",
  dims: "11の日常能力",
  meta1: "33の自己報告項目＋任意の身体ベースライン。所要時間は約8分。",
  meta2: "直近1か月の実際のパフォーマンスに基づいて回答してください。",
  start: "検査を開始",
};

export default function CapabilityIntro() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const dims = capabilityDimensions.map((d) => ({ key: d.key, main: jaMode ? d.labelJa : zhMode ? d.labelZh : d.label, sub: jaMode ? "" : zhMode ? d.label : d.labelZh }));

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
                <span className="w-2 h-2 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <div><span className="font-medium text-slate-100">{d.main}</span>{d.sub && <span className="text-slate-400 ml-2 text-xs">{d.sub}</span>}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={CAPABILITY_INFO} />
        <Link href="/assessment/capability/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-rose-500 text-white text-sm font-semibold hover:bg-rose-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

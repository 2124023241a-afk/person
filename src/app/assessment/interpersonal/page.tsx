"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { INTERPERSONAL_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "人际与协作档案",
  sub: "测量共情四维与五种冲突处理模式，看看你如何理解他人、处理分歧。",
  meta1: "24 道改编自评题，约 6 分钟。",
  meta2: "按真实习惯作答，冲突风格没有好坏。",
  start: "开始评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Interpersonal & Collaboration Profile",
  sub: "Measures four empathy dimensions and five conflict-handling styles to show how you understand others and manage disagreement.",
  meta1: "24 adapted self-report items. Approximately 6 minutes.",
  meta2: "Answer by your real habits; conflict styles are not good or bad.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "対人とコラボレーションプロフィール",
  sub: "共感の4つの側面と5つの対立処理スタイルを測り、他者理解と対立対応の傾向を示します。",
  meta1: "24問（改変自記式）。約6分。",
  meta2: "実際の習慣で回答してください。対立スタイルに良い悪いはありません。",
  start: "評価を始める",
};

export default function InterpersonalIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3 text-center">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-base text-center">{t.sub}</p>
        <div className="text-sm text-slate-400 mb-8 space-y-2 text-center">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={INTERPERSONAL_INFO} />
        <div className="flex justify-center"><Link href="/assessment/interpersonal/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-500 text-white text-sm font-semibold hover:bg-teal-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

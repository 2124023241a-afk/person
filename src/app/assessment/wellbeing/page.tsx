"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { WELLBEING_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "压力与生活质量档案",
  sub: "测量感知压力、生活满意度、生命意义感与情绪平衡，对照公开参考区间给出结论。",
  meta1: "32 道改编自评题，约 6 分钟。",
  meta2: "按过去一个月 / 过去两周的真实感受作答。",
  start: "开始评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Stress & Wellbeing Profile",
  sub: "Measures perceived stress, life satisfaction, meaning in life, and emotional balance against published reference ranges.",
  meta1: "32 adapted self-report items. Approximately 6 minutes.",
  meta2: "Answer based on the last month (stress) and the past two weeks (emotion).",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "ストレスとウェルビーイングプロフィール",
  sub: "知覚ストレス、生活満足度、人生の意味、感情のバランスを公開の参考範囲と照らし合わせて測ります。",
  meta1: "32問（改変自記式）。約6分。",
  meta2: "この1か月（ストレス）とこの2週間（感情）の実際の感覚で回答してください。",
  start: "評価を始める",
};

export default function WellbeingIntro() {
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
        <AssessmentInfoSection info={WELLBEING_INFO} />
        <div className="flex justify-center"><Link href="/assessment/wellbeing/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-rose-500 text-white text-sm font-semibold hover:bg-rose-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

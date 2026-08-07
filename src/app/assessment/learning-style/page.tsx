"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { LEARNING_STYLE_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, GraduationCap } from "lucide-react";

const zh = {
  back: "返回",
  title: "感官学习风格",
  sub: "你是视觉型、听觉型还是动觉型学习者？看看哪种方式最容易帮你进入状态。",
  meta1: "12 道自评题，约 3 分钟。",
  meta2: "回想你真正学进去的时刻作答，而不是你希望成为的样子。",
  start: "开始测试",
};

const en: typeof zh = {
  back: "Back",
  title: "Sensory Learning Style",
  sub: "Are you a visual, auditory, or kinesthetic learner? See which format helps you click into learning fastest.",
  meta1: "12 self-report items. Approximately 3 minutes.",
  meta2: "Think about the moments you truly learned, not the learner you wish you were.",
  start: "Start Test",
};

const ja: typeof zh = {
  back: "戻る",
  title: "感覚学習スタイル",
  sub: "あなたは視覚型？聴覚型？それとも身体感覚型？どの形式が最も学習に入り込みやすいかを見つけましょう。",
  meta1: "12の自己報告項目。所要時間は約3分。",
  meta2: "なりたい姿ではなく、実際に学びが進んだ瞬間を思い出して答えてください。",
  start: "テストを開始",
};

export default function LearningStyleIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-6 flex justify-center"><div className="w-14 h-14 rounded-2xl bg-teal-500/15 text-teal-400 border border-teal-500/25 flex items-center justify-center"><GraduationCap className="w-7 h-7" /></div></div>
        <h1 className="text-3xl font-bold mb-3 text-center">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-base text-center leading-relaxed">{t.sub}</p>
        <div className="text-sm text-slate-400 mb-8 space-y-2 text-center">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={LEARNING_STYLE_INFO} />
        <div className="flex justify-center"><Link href="/assessment/learning-style/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-500 text-white text-sm font-semibold hover:bg-teal-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

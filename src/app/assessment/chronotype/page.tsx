"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { CHRONOTYPE_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Sunrise } from "lucide-react";

const zh = {
  back: "返回",
  title: "昼夜节律类型",
  sub: "你是清晨型、夜晚型，还是中间型？看看你的精力高峰落在一天里的哪个时段。",
  meta1: "12 道自评题，约 3 分钟。",
  meta2: "按最近几周的日常作息作答，不要按理想状态作答。",
  start: "开始测试",
};

const en: typeof zh = {
  back: "Back",
  title: "Chronotype Profile",
  sub: "Are you a morning person, a night owl, or somewhere in between? Discover when your energy peaks.",
  meta1: "12 self-report items. Approximately 3 minutes.",
  meta2: "Answer based on your recent weeks, not your ideal schedule.",
  start: "Start Test",
};

const ja: typeof zh = {
  back: "戻る",
  title: "クロノタイプ（体内時計）",
  sub: "あなたは朝型？夜型？それとも中間型？一日の中でエネルギーが高まる時間帯を見つけましょう。",
  meta1: "12の自己報告項目。所要時間は約3分。",
  meta2: "理想のスケジュールではなく、ここ数週間の実際の生活リズムで答えてください。",
  start: "テストを開始",
};

export default function ChronotypeIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-6 flex justify-center"><div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-400 border border-amber-500/25 flex items-center justify-center"><Sunrise className="w-7 h-7" /></div></div>
        <h1 className="text-3xl font-bold mb-3 text-center">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-base text-center leading-relaxed">{t.sub}</p>
        <div className="text-sm text-slate-400 mb-8 space-y-2 text-center">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={CHRONOTYPE_INFO} />
        <div className="flex justify-center"><Link href="/assessment/chronotype/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

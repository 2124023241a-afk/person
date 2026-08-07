"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { N_BACK_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Brain } from "lucide-react";

const zh = {
  back: "返回",
  title: "工作记忆 N-Back",
  sub: "连续记住倒数第二个字母，判断当前字母是否与它相同。这是客观的工作记忆更新任务。",
  meta1: "3 轮练习加 24 轮正式，每轮约 3 秒，全程约 2 分钟。",
  meta2: "结果只来自你的实际表现，不依赖自我评价。",
  start: "开始任务",
};

const en: typeof zh = {
  back: "Back",
  title: "Working Memory N-Back",
  sub: "Remember the letter two positions back and decide whether the current letter matches it. An objective working-memory update task.",
  meta1: "3 practice trials plus 24 scored trials, about 3 seconds each, roughly 2 minutes total.",
  meta2: "Results come from actual performance, not self-report.",
  start: "Start Task",
};

const ja: typeof zh = {
  back: "戻る",
  title: "作業記憶 N-Back",
  sub: "2つ前の文字を覚え、現在の文字と一致するか判断します。客観的な作業記憶タスクです。",
  meta1: "練習3試行＋本番24試行、各約3秒、全体で約2分。",
  meta2: "自己評価ではなく実際のパフォーマンスから結果を算出します。",
  start: "タスクを始める",
};

export default function NBackIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <div className="flex items-center gap-2 mb-3"><Brain className="w-4 h-4 text-cyan-400" /><span className="text-sm font-semibold">N=2</span></div>
          <p className="text-xs text-slate-400 leading-relaxed mb-2">{t.meta1}</p>
          <p className="text-xs text-slate-400 leading-relaxed">{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={N_BACK_INFO} />
        <Link href="/assessment/n-back/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

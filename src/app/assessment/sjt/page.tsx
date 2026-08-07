"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { SJT_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "工作情境判断",
  sub: "面对真实工作中的沟通、冲突、执行与协作情境，你会怎么选。",
  meta1: "6 个情境，每题 4 个选项，约 6 分钟。",
  meta2: "选择你最可能真正采取的做法，而不是“最正确”的做法。",
  start: "开始评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Workplace Situational Judgment",
  sub: "What you would actually do in real communication, conflict, execution, and collaboration situations.",
  meta1: "6 scenarios, 4 options each. Approximately 6 minutes.",
  meta2: "Choose what you would most likely do, not the most 'correct' option.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "職場の状況判断",
  sub: "実際の職場でのコミュニケーション、対立、実行、コラボレーションの場面で、あなたならどう動くかを測ります。",
  meta1: "6つの状況、各4択。約6分。",
  meta2: "最も「正しい」選択ではなく、実際にやりそうな行動を選んでください。",
  start: "評価を始める",
};

export default function SjtIntro() {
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
        <AssessmentInfoSection info={SJT_INFO} />
        <div className="flex justify-center"><Link href="/assessment/sjt/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

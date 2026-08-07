"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { CRITICAL_THINKING_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "批判性思维测评",
  sub: "用职场情境测假设识别、逻辑演绎、推断判断与论证评估。",
  meta1: "12 道题 · 4 个子维度 · 约 8 分钟",
  meta2: "按逻辑作答，不要凭直觉猜测；结果反映本次推理表现。",
  deviceHint: "建议在电脑上完成，减少阅读干扰。",
  start: "开始测评",
};

const en: typeof zh = {
  back: "Back",
  title: "Critical Thinking Assessment",
  sub: "Workplace scenarios measuring assumptions, deductions, inferences, and argument evaluation.",
  meta1: "12 items · 4 subtests · about 8 minutes",
  meta2: "Answer logically rather than by gut feel; results reflect this reasoning sample.",
  deviceHint: "Best completed on a computer to reduce reading distractions.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "批判的思考評価",
  sub: "職場のシナリオで前提・演繹・推論・論証評価を測定します。",
  meta1: "12問・4サブテスト・約8分",
  meta2: "直感ではなく論理的に回答してください。結果は今回の推理パフォーマンスを示します。",
  deviceHint: "読解の妨げを減らすため、パソコンでの受験をおすすめします。",
  start: "評価を始める",
};

export default function CriticalThinkingIntro() {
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
          <p className="text-indigo-400/80">{t.deviceHint}</p>
        </div>
        <AssessmentInfoSection info={CRITICAL_THINKING_INFO} />
        <div className="flex justify-center"><Link href="/assessment/critical-thinking/take" className="mq-primary-btn px-6 py-3">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

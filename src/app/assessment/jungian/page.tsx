"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { JUNGIAN_INFO } from "@/lib/assessment-info";
import { jungianDimensions } from "@/lib/questions/jungian";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Brain } from "lucide-react";

const zh = {
  back: "返回",
  title: "荣格认知功能测试",
  sub: "测量荣格八种认知功能（Ni / Ne / Si / Se / Ti / Te / Fi / Fe），看清你的主导功能、辅助功能与盲点。",
  dims: "8 种认知功能",
  meta1: "40 道自评题（每个功能 5 题），约 8 分钟。",
  meta2: "结果用于自我认识与成长规划，不是临床诊断，也不等同于 MBTI 类型判定。",
  start: "开始测试",
};

const en: typeof zh = {
  back: "Back",
  title: "Jungian Cognitive Functions",
  sub: "Measure the eight Jungian functions (Ni / Ne / Si / Se / Ti / Te / Fi / Fe) and see your dominant, auxiliary, and blind-spot functions.",
  dims: "8 Cognitive Functions",
  meta1: "40 self-report items, 5 per function. Approximately 8 minutes.",
  meta2: "Results support self-understanding and growth planning. They are not clinical diagnosis or an MBTI type verdict.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "ユング認知機能テスト",
  sub: "ユングの8つの認知機能（Ni / Ne / Si / Se / Ti / Te / Fi / Fe）を測定し、主機能・補助機能・盲点を明らかにします。",
  dims: "8つの認知機能",
  meta1: "自己報告40問（各機能5問）、約8分。",
  meta2: "自己理解と成長計画のための結果であり、臨床診断やMBTIタイプ判定ではありません。",
  start: "テストを始める",
};

export default function JungianIntro() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const jaMode = t === ja;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessments" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <h2 className="font-semibold text-sm mb-4 flex items-center gap-2"><Brain className="w-4 h-4 text-violet-400" />{t.dims}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {jungianDimensions.map((d) => (
              <div key={d.key} className="flex items-start gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                <div>
                  <span className="font-medium text-slate-100">{zhMode ? d.labelZh : jaMode ? d.labelJa : d.label}</span>
                  <span className="text-slate-400 ml-2 text-xs">{zhMode ? d.label : jaMode ? d.labelJa : d.labelZh}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-sm text-slate-400 mb-8 space-y-2">
          <p>{t.meta1}</p>
          <p>{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={JUNGIAN_INFO} />
        <Link href="/assessment/jungian/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-500 text-white text-sm font-semibold hover:bg-violet-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { PROCESSING_SPEED_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Gauge } from "lucide-react";

const zh = {
  back: "返回",
  title: "处理速度与一致性",
  sub: "尽快判断目标字符是否出现在五个字符中。速度与反应稳定性都来自真实表现，不是自我评估。",
  meta1: "3 轮练习加 24 轮正式，约 2 分钟。",
  meta2: "同时计算准确率、平均反应时间和反应时间一致性。",
  start: "开始任务",
};

const en: typeof zh = {
  back: "Back",
  title: "Processing Speed & Consistency",
  sub: "Decide as fast as possible whether the target character appears among five characters. Both speed and response stability come from actual performance.",
  meta1: "3 practice trials plus 24 scored trials, about 2 minutes total.",
  meta2: "Accuracy, average response time, and response-time consistency are scored together.",
  start: "Start Task",
};

const ja: typeof zh = {
  back: "戻る",
  title: "処理速度と一貫性",
  sub: "目標の文字が5つの文字の中にあるかをできるだけ速く判断します。速度も反応の安定性も実際のパフォーマンスから算出されます。",
  meta1: "練習3試行＋本番24試行、約2分。",
  meta2: "正答率、平均反応時間、反応時間の一貫性をまとめてスコア化します。",
  start: "タスクを始める",
};

export default function ProcessingSpeedIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessments" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <div className="flex items-center gap-2 mb-3"><Gauge className="w-4 h-4 text-cyan-400" /><span className="text-sm font-semibold">Speed 路 Stability</span></div>
          <p className="text-xs text-slate-400 leading-relaxed mb-2">{t.meta1}</p>
          <p className="text-xs text-slate-400 leading-relaxed">{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={PROCESSING_SPEED_INFO} />
        <Link href="/assessment/processing-speed/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { DECISION_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "决策校准与时间偏好",
  sub: "测两件事：你的自信度是否等于真实准确率，以及你更偏向即时回报还是长期回报。",
  meta1: "8 道常识题 + 7 组时间选择，约 5 分钟。",
  meta2: "按第一直觉作答，自信度使用 50-100%。",
  deviceHint: "建议在电脑上完成；时间偏好部分需要连续做多个选择。",
  start: "开始评估",
};

const en: typeof zh = {
  back: "Back",
  title: "Decision Calibration & Time Preference",
  sub: "Measures whether your confidence matches your real accuracy, and whether you prefer immediate or long-term rewards.",
  meta1: "8 knowledge questions + 7 time-preference pairs. Approximately 5 minutes.",
  meta2: "Answer with your first instinct and rate confidence from 50-100%.",
  deviceHint: "Best completed on a computer; the time-preference section requires several consecutive choices.",
  start: "Start Assessment",
};

const ja: typeof zh = {
  back: "戻る",
  title: "意思決定キャリブレーションと時間選好",
  sub: "自信度が実際の正確さと一致しているか、即時報酬と長期報酬のどちらを好むかを測ります。",
  meta1: "知識問題8問＋時間選好7組。約5分。",
  meta2: "最初の直感で回答し、自信度は50〜100%で評価してください。",
  deviceHint: "パソコンでの受験をおすすめします。時間選好では連続して選択を行います。",
  start: "評価を始める",
};

export default function DecisionIntro() {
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
          <p className="text-violet-400/80">{t.deviceHint}</p>
        </div>
        <AssessmentInfoSection info={DECISION_INFO} />
        <div className="flex justify-center"><Link href="/assessment/decision/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-500 text-white text-sm font-semibold hover:bg-violet-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

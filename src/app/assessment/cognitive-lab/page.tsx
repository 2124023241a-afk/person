"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { COGNITIVE_LAB_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  back: "返回",
  title: "认知实验室",
  sub: "用客观任务测量执行控制、持续注意与抽象推理，结果受注意力影响，适合重复测量。",
  meta1: "Stroop 12 次 + SART 24 次 + 推理 6 题，约 4 分钟。",
  meta2: "尽量快且准；中途不要刷新页面。",
  deviceHint: "建议在电脑上完成；需要快速键盘或鼠标反应。",
  start: "开始任务",
};

const en: typeof zh = {
  back: "Back",
  title: "Cognitive Lab",
  sub: "Objective tasks for executive control, sustained attention, and abstract reasoning. Results vary with focus and are best for repeated baselines.",
  meta1: "12 Stroop + 24 SART + 6 reasoning items. Approximately 4 minutes.",
  meta2: "Be as fast and accurate as possible; do not refresh mid-way.",
  deviceHint: "Best completed on a computer; tasks require fast keyboard or mouse reactions.",
  start: "Start Tasks",
};

const ja: typeof zh = {
  back: "戻る",
  title: "認知ラボ",
  sub: "実行制御・持続的注意・抽象推理を客観タスクで測定します。結果は集中度に左右されるため、繰り返し測定に適しています。",
  meta1: "Stroop 12回 + SART 24回 + 推理 6問。約4分。",
  meta2: "できるだけ速く正確に。途中でページを更新しないでください。",
  deviceHint: "パソコンでの受験をおすすめします。素早いキーボード／マウス操作が必要です。",
  start: "タスクを始める",
};

export default function CognitiveLabIntro() {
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
          <p className="text-cyan-400/80">{t.deviceHint}</p>
        </div>
        <AssessmentInfoSection info={COGNITIVE_LAB_INFO} />
        <div className="flex justify-center"><Link href="/assessment/cognitive-lab/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link></div>
      </main>
    </div>
  );
}

"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { TASK_SWITCHING_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { ArrowRight, Shuffle } from "lucide-react";

const zh = {
  back: "返回",
  title: "任务切换",
  sub: "在“奇偶”和“大小”两种规则之间快速切换判断数字。切换成本来自实际反应时间，不是自我评估。",
  meta1: "3 轮练习加 40 轮正式，约 3 分钟。",
  meta2: "综合准确率、速度和规则切换成本。",
  start: "开始任务",
};

const en: typeof zh = {
  back: "Back",
  title: "Task Switching",
  sub: "Switch quickly between parity and magnitude rules while judging numbers. Switch cost is measured from actual response times.",
  meta1: "3 practice trials plus 40 scored trials, about 3 minutes total.",
  meta2: "Accuracy, speed, and rule-switch cost are combined into one score.",
  start: "Start Task",
};

const ja: typeof zh = {
  back: "戻る",
  title: "タスク切替",
  sub: "「偶数・奇数」と「大小」のルールを素早く切り替えながら数字を判断します。切替コストは実際の反応時間から算出されます。",
  meta1: "練習3試行＋本番40試行、約3分。",
  meta2: "正答率、速度、ルール切替コストをまとめてスコア化します。",
  start: "タスクを始める",
};

export default function TaskSwitchingIntro() {
  const t = useI18n(zh, en, ja);
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/assessments" backLabel={t.back} />
      <main className="max-w-3xl mx-auto px-8 py-12">
        <h1 className="text-2xl font-bold mb-3">{t.title}</h1>
        <p className="text-slate-300 mb-8 text-sm">{t.sub}</p>
        <div className="p-6 rounded-xl bg-navy-900 border border-navy-800 mb-8">
          <div className="flex items-center gap-2 mb-3"><Shuffle className="w-4 h-4 text-violet-400" /><span className="text-sm font-semibold">Flexibility · Switch Cost</span></div>
          <p className="text-xs text-slate-400 leading-relaxed mb-2">{t.meta1}</p>
          <p className="text-xs text-slate-400 leading-relaxed">{t.meta2}</p>
        </div>
        <AssessmentInfoSection info={TASK_SWITCHING_INFO} />
        <Link href="/assessment/task-switching/take" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-500 text-white text-sm font-semibold hover:bg-violet-400 transition-colors">{t.start}<ArrowRight className="w-4 h-4" /></Link>
      </main>
    </div>
  );
}

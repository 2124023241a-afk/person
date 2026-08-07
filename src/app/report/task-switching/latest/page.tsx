"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { TASK_SWITCHING_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { History, Printer, RotateCcw } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "任务切换报告",
  subtitle: "认知灵活性 路 切换成本",
  score: "能力得分",
  accuracy: "准确率",
  speed: "速度分",
  efficiency: "切换效率",
  switchCost: "切换成本",
  switchAccuracy: "切换准确率",
  repeatAccuracy: "重复准确率",
  rt: "平均反应时间",
  noAssessment: "未找到任务记录。",
  take: "去做任务切换",
  history: "历史",
  retake: "重测",
  print: "打印",
  interpretationTitle: "结果解读",
  highText: "切换成本低，规则间转换高效，适合多任务和快速换挡的工作。",
  mediumText: "切换效率中等，注意减少规则转换时的犹豫。",
  lowText: "切换成本偏高，建议先提高单一规则的熟练度，再做交替规则练习。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Task Switching Report",
  subtitle: "Cognitive flexibility 路 switch cost",
  score: "Ability Score",
  accuracy: "Accuracy",
  speed: "Speed",
  efficiency: "Switch Efficiency",
  switchCost: "Switch Cost",
  switchAccuracy: "Switch Accuracy",
  repeatAccuracy: "Repeat Accuracy",
  rt: "Avg Response Time",
  noAssessment: "No task record found.",
  take: "Take Task Switching",
  history: "History",
  retake: "Retake",
  print: "Print",
  interpretationTitle: "Interpretation",
  highText: "Switch cost is low and rule shifting is efficient, a good fit for multitasking and fast-changing work.",
  mediumText: "Switching efficiency is moderate. Try to reduce hesitation when the rule changes.",
  lowText: "Switch cost is high. Build fluency in each single rule first, then practice alternating rules.",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "タスク切替レポート",
  subtitle: "認知的柔軟性 路 切替コスト",
  score: "能力スコア",
  accuracy: "正答率",
  speed: "速度スコア",
  efficiency: "切替効率",
  switchCost: "切替コスト",
  switchAccuracy: "切替時正答率",
  repeatAccuracy: "反復時正答率",
  rt: "平均反応時間",
  noAssessment: "タスク記録が見つかりません。",
  take: "タスク切替を受ける",
  history: "履歴",
  retake: "再テスト",
  print: "印刷",
  interpretationTitle: "結果の解釈",
  highText: "切替コストが低く、ルール間の切り替えが効率的です。マルチタスクや変化の多い仕事に向いています。",
  mediumText: "切替効率は中程度です。ルールが変わるときの迷いを減らしましょう。",
  lowText: "切替コストが高めです。まず各ルールを単独で習熟し、その後で交互練習をしてください。",
};

export default function TaskSwitchingReport() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    fetch("/api/assessment/task-switching/latest").then((r) => r.json()).then(setData).catch(() => setData({ error: true }));
  }, []);
  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>;
  if ("error" in data || !data.current) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.noAssessment}</p><Link href="/assessment/task-switching" className="text-violet-400 hover:text-violet-300">{t.take}</Link></div></div></div>;
  }
  const c = data.current as Record<string, number>;
  const cards = [
    { label: t.score, value: `${Math.round(c.score)}/100`, accent: "text-violet-400 bg-violet-500/15" },
    { label: t.accuracy, value: `${Math.round(c.accuracy * 100)}%`, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.switchCost, value: `${Math.round(c.switchCost)}ms`, accent: "text-amber-400 bg-amber-500/15" },
    { label: t.switchAccuracy, value: `${Math.round(c.switchAccuracy * 100)}%`, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.repeatAccuracy, value: `${Math.round(c.repeatAccuracy * 100)}%`, accent: "text-sky-400 bg-sky-500/15" },
    { label: t.rt, value: `${Math.round(c.avgResponseTime)}ms`, accent: "text-indigo-400 bg-indigo-500/15" },
  ];
  const interpretation = c.score >= 80 ? t.highText : c.score >= 60 ? t.mediumText : t.lowText;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.print()} className="no-print mq-ghost-btn px-3 py-1.5 text-xs"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/task-switching/history" className="mq-ghost-btn px-3 py-1.5 text-xs"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/task-switching" className="mq-ghost-btn px-3 py-1.5 text-xs"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {cards.map((card) => (
            <div key={card.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + card.accent}><span className="w-4 h-4" /></div>
              <p className="text-[10px] text-slate-500 mb-1">{card.label}</p>
              <p className="text-xl font-semibold mq-numeral">{card.value}</p>
            </div>
          ))}
        </div>
        <section className="mq-surface rounded-xl p-5 mb-8 border border-violet-500/20">
          <h2 className="text-sm font-semibold mb-2 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-violet-400" />{t.interpretationTitle}</h2>
          <p className="text-xs text-slate-400 leading-relaxed">{interpretation}</p>
        </section>
        <AssessmentInfoSection info={TASK_SWITCHING_INFO} />
      </main>
    </div>
  );
}

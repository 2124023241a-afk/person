"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { PROCESSING_SPEED_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { History, Printer, RotateCcw } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "处理速度与一致性报告",
  subtitle: "知觉速度 路 反应稳定性",
  score: "能力得分",
  accuracy: "准确率",
  speed: "速度分",
  consistency: "一致性",
  rt: "平均反应时间",
  noAssessment: "未找到任务记录。",
  take: "去做处理速度任务",
  history: "历史",
  retake: "重测",
  print: "打印",
  interpretationTitle: "结果解读",
  highText: "速度与稳定性都处于良好区间，适合需要快速处理信息的工作节奏。",
  mediumText: "速度与稳定性整体可用，仍有提升空间；减少走神和反应波动能提高分数。",
  lowText: "当前结果提示速度和反应稳定性仍有明显提升空间，建议在休息充足、干扰较少时重测。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Processing Speed & Consistency Report",
  subtitle: "Perceptual speed 路 response stability",
  score: "Ability Score",
  accuracy: "Accuracy",
  speed: "Speed",
  consistency: "Consistency",
  rt: "Avg Response Time",
  noAssessment: "No task record found.",
  take: "Take Processing Speed",
  history: "History",
  retake: "Retake",
  print: "Print",
  interpretationTitle: "Interpretation",
  highText: "Speed and consistency are both in a strong range, suitable for work that requires fast information processing.",
  mediumText: "Speed and consistency are usable but can improve. Reducing distraction and response variability will raise the score.",
  lowText: "This result suggests clear room to improve speed and response stability. Retake when rested and free from distractions.",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "処理速度と一貫性レポート",
  subtitle: "知覚速度 路 反応安定性",
  score: "能力スコア",
  accuracy: "正答率",
  speed: "速度スコア",
  consistency: "一貫性",
  rt: "平均反応時間",
  noAssessment: "タスク記録が見つかりません。",
  take: "処理速度タスクを受ける",
  history: "履歴",
  retake: "再テスト",
  print: "印刷",
  interpretationTitle: "結果の解釈",
  highText: "速度と一貫性は良好な範囲にあり、素早い情報処理が必要な仕事に向いています。",
  mediumText: "速度と一貫性は使える状態ですが、改善の余地があります。集中と反応のばらつきを減らすとスコアが上がります。",
  lowText: "速度と反応の安定性に改善の余地があることを示しています。休息をとり、集中できる状態で再テストしてください。",
};

export default function ProcessingSpeedReport() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    fetch("/api/assessment/processing-speed/latest").then((r) => r.json()).then(setData).catch(() => setData({ error: true }));
  }, []);
  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;
  if ("error" in data || !data.current) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.noAssessment}</p><Link href="/assessment/processing-speed" className="text-cyan-400 hover:text-cyan-300">{t.take}</Link></div></div></div>;
  }
  const c = data.current as Record<string, number>;
  const cards = [
    { label: t.score, value: `${Math.round(c.score)}/100`, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.accuracy, value: `${Math.round(c.accuracy * 100)}%`, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.speed, value: Math.round(c.speedScore), accent: "text-violet-400 bg-violet-500/15" },
    { label: t.consistency, value: Math.round(c.consistencyScore), accent: "text-amber-400 bg-amber-500/15" },
    { label: t.rt, value: `${Math.round(c.avgResponseTime)}ms`, accent: "text-sky-400 bg-sky-500/15" },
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
            <Link href="/report/processing-speed/history" className="mq-ghost-btn px-3 py-1.5 text-xs"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/processing-speed" className="mq-ghost-btn px-3 py-1.5 text-xs"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {cards.map((card) => (
            <div key={card.label} className="mq-surface rounded-xl p-4">
              <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + card.accent}><span className="w-4 h-4" /></div>
              <p className="text-[10px] text-slate-500 mb-1">{card.label}</p>
              <p className="text-xl font-semibold mq-numeral">{card.value}</p>
            </div>
          ))}
        </div>
        <section className="mq-surface rounded-xl p-5 mb-8 border border-cyan-500/20">
          <h2 className="text-sm font-semibold mb-2 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />{t.interpretationTitle}</h2>
          <p className="text-xs text-slate-400 leading-relaxed">{interpretation}</p>
        </section>
        <AssessmentInfoSection info={PROCESSING_SPEED_INFO} />
      </main>
    </div>
  );
}

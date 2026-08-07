"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { N_BACK_INFO } from "@/lib/assessment-info";
import { useI18n } from "@/lib/i18n";
import { History, Printer, RotateCcw } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "N-Back 报告",
  subtitle: "工作记忆更新能力",
  score: "能力得分",
  accuracy: "准确率",
  dPrime: "灵敏度 d'",
  rt: "平均反应时间",
  noAssessment: "未找到任务记录。",
  take: "去做 N-Back",
  history: "历史",
  retake: "重测",
  print: "打印",
  interpretationTitle: "结果解读",
  highText: "工作记忆更新效率良好，能在持续追踪信息的同时保持高准确率。",
  mediumText: "工作记忆更新表现中等，建议通过减少干扰和保持节奏来稳定成绩。",
  lowText: "当前结果提示工作记忆更新仍有提升空间，可在注意力状态较好时重测并练习追踪任务。",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "N-Back Report",
  subtitle: "Working memory updating",
  score: "Ability Score",
  accuracy: "Accuracy",
  dPrime: "d-prime",
  rt: "Avg Response Time",
  noAssessment: "No task record found.",
  take: "Take N-Back",
  history: "History",
  retake: "Retake",
  print: "Print",
  interpretationTitle: "Interpretation",
  highText: "Working-memory updating is efficient, maintaining high accuracy while continuously tracking information.",
  mediumText: "Working-memory updating is moderate. Reduce distractions and keep a steady pace to stabilize performance.",
  lowText: "This result suggests room to improve working-memory updating. Retake when focused and practice tracking tasks.",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "N-Back レポート",
  subtitle: "作業記憶の更新能力",
  score: "能力スコア",
  accuracy: "正答率",
  dPrime: "d-prime",
  rt: "平均反応時間",
  noAssessment: "タスク記録が見つかりません。",
  take: "N-Back を受ける",
  history: "履歴",
  retake: "再テスト",
  print: "印刷",
  interpretationTitle: "結果の解釈",
  highText: "作業記憶の更新が効率的で、情報を追跡しながら高い正答率を保てています。",
  mediumText: "作業記憶の更新は中程度です。集中と一定のペースで成績を安定させましょう。",
  lowText: "作業記憶の更新に改善の余地があります。集中できる状態で再テストし、追跡課題を練習してください。",
};

export default function NBackReport() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    fetch("/api/assessment/n-back/latest").then((r) => r.json()).then(setData).catch(() => setData({ error: true }));
  }, []);
  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;
  if ("error" in data || !data.current) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.noAssessment}</p><Link href="/assessment/n-back" className="text-cyan-400 hover:text-cyan-300">{t.take}</Link></div></div></div>;
  }
  const c = data.current as Record<string, number>;
  const cards = [
    { label: t.score, value: `${Math.round(c.score)}/100`, accent: "text-cyan-400 bg-cyan-500/15" },
    { label: t.accuracy, value: `${Math.round(c.accuracy * 100)}%`, accent: "text-emerald-400 bg-emerald-500/15" },
    { label: t.dPrime, value: c.dPrime.toFixed(2), accent: "text-violet-400 bg-violet-500/15" },
    { label: t.rt, value: `${Math.round(c.avgResponseTime)}ms`, accent: "text-amber-400 bg-amber-500/15" },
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
            <Link href="/report/n-back/history" className="mq-ghost-btn px-3 py-1.5 text-xs"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/n-back" className="mq-ghost-btn px-3 py-1.5 text-xs"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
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
        <AssessmentInfoSection info={N_BACK_INFO} />
      </main>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { useI18n } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";

const zh = {
  latest: "最新报告",
  title: "任务切换历史",
  empty: "还没有任务记录。",
  take: "去做任务切换",
  error: "无法加载历史记录。",
  score: "得分",
  accuracy: "准确率",
  switchCost: "切换成本",
};
const en: typeof zh = {
  latest: "Latest Report",
  title: "Task Switching History",
  empty: "No task records yet.",
  take: "Take Task Switching",
  error: "Unable to load history.",
  score: "Score",
  accuracy: "Accuracy",
  switchCost: "Switch Cost",
};
const ja: typeof zh = {
  latest: "最新レポート",
  title: "タスク切替の履歴",
  empty: "タスク記録はまだありません。",
  take: "タスク切替を受ける",
  error: "履歴を読み込めませんでした。",
  score: "スコア",
  accuracy: "正答率",
  switchCost: "切替コスト",
};

export default function TaskSwitchingHistory() {
  const t = useI18n(zh, en, ja);
  const [data, setData] = useState<{ assessments?: Array<Record<string, unknown>>; error?: boolean } | null>(null);
  useEffect(() => {
    fetch("/api/assessment/task-switching/history").then((r) => r.json()).then(setData).catch(() => setData({ error: true }));
  }, []);
  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" /></div>;
  if (data.error || !data.assessments) return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/report/task-switching/latest" backLabel={t.latest} /><p className="text-center text-slate-400 mt-16">{t.error}</p></div>;
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/task-switching/latest" backLabel={t.latest} />
      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6"><h1 className="text-xl font-semibold">{t.title}</h1><Link href="/assessment/task-switching" className="mq-ghost-btn px-3 py-1.5 text-xs">{t.take}<ArrowRight className="w-3 h-3" /></Link></div>
        {data.assessments.length === 0 ? <p className="text-slate-500 text-sm">{t.empty}</p> : (
          <div className="space-y-3">
            {data.assessments.map((a) => {
              const r = a as Record<string, number>;
              return (
                <div key={String(a.id)} className="mq-surface rounded-xl p-4 flex items-center justify-between">
                  <div><p className="text-xs text-slate-400">{new Date(String(a.createdAt)).toLocaleString()}</p><p className="text-sm mt-1">{t.score} {Math.round(r.score)} · {t.accuracy} {Math.round(r.accuracy * 100)}% · {t.switchCost} {Math.round(r.switchCost)}ms</p></div>
                  <Link href="/report/task-switching/latest" className="text-xs text-violet-400">{t.latest}</Link>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

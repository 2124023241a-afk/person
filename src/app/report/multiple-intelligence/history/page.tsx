"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import { miDimensions } from "@/lib/questions/multiple-intelligence";
import { useI18n, useLang } from "@/lib/i18n";
import { HistoryData, MIAssessment } from "@/lib/api-types";
import { ArrowRight } from "lucide-react";

const colors: Record<string, string> = {
  Language: "#24b3a6",
  "Logic & Math": "#4cb782",
  Spatial: "#f5a623",
  Musical: "#e57cd8",
  Physical: "#4da8da",
  Social: "#34d399",
  "Self-Awareness": "#a78bfa",
  Nature: "#fb923c",
};

const zh = {
  latestReport: "最新报告",
  error: "无法加载历史记录。",
  takeAssessment: "去做测评",
  title: "多元智能历史",
  subtitle: "{n} 次测评 - 加德纳 8 个维度",
  takeAgain: "再测一次",
  empty: "还没有完成的测评。",
  emptyLink: "去做多元智能测评",
  allAssessments: "全部测评",
  latestReportLink: "最新报告",
  strongest: "最强",
};

const en: typeof zh = {
  latestReport: "Latest Report",
  error: "Unable to load history.",
  takeAssessment: "Take the assessment",
  title: "Multiple Intelligences History",
  subtitle: "{n} assessment{s} - Gardner's 8 dimensions",
  takeAgain: "Take Again",
  empty: "No completed assessments yet.",
  emptyLink: "Take the Multiple Intelligences assessment",
  allAssessments: "All Assessments",
  latestReportLink: "Latest Report",
  strongest: "Strongest",
};

const ja: typeof zh = {
  latestReport: "最新レポート",
  error: "履歴を読み込めませんでした。",
  takeAssessment: "評価を受ける",
  title: "多重知能の履歴",
  subtitle: "{n}回の評価 - ガードナーの8次元",
  takeAgain: "もう一度受ける",
  empty: "完了した評価はまだありません。",
  emptyLink: "多重知能評価を受ける",
  allAssessments: "すべての評価",
  latestReportLink: "最新レポート",
  strongest: "最強",
};

export default function MIHistoryPage() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const [data, setData] = useState<HistoryData<MIAssessment> | null>(null);

  useEffect(() => {
    fetch("/api/assessment/multiple-intelligence/history").then(r => r.json()).then(d => setData(d)).catch(() => setData({ error: true } as unknown as HistoryData<MIAssessment>));
  }, []);

  if (!data) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if ((data as unknown as { error?: boolean }).error || !data.assessments) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel="Dashboard" /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.error}</p><Link href="/assessment/multiple-intelligence" className="text-emerald-400 hover:text-emerald-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const assessments = data.assessments || [];
  const sub = t.subtitle.replace("{n}", String(assessments.length)).replace("{s}", assessments.length === 1 ? "" : "s");
  const labelOf = (d: (typeof miDimensions)[number]) => (jaMode ? d.labelJa : zhMode ? d.labelZh : d.label);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/multiple-intelligence/latest" backLabel={t.latestReport} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
            <p className="text-sm text-slate-400">{sub}</p>
          </div>
          <Link href="/assessment/multiple-intelligence" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors">{t.takeAgain}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>

        {assessments.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">{t.empty} <Link href="/assessment/multiple-intelligence" className="text-emerald-400 hover:text-emerald-300">{t.emptyLink}</Link></div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">{t.allAssessments}</h2>
            {assessments.map((a) => {
              const scores = a as unknown as Record<string, number>;
              const ranked = miDimensions.map(d => ({ key: d.key, label: labelOf(d), pct: Math.round((scores[d.key] || 3) * 20) })).sort((x, y) => y.pct - x.pct);
              return (
                <div key={a.id} className="p-4 rounded-lg mq-surface">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</p>
                    <div className="flex items-center gap-3">
                      <p className="text-[10px] text-slate-500">{t.strongest}: <span className="text-emerald-400">{ranked[0].label} {ranked[0].pct}%</span></p>
                      <Link href="/report/multiple-intelligence/latest" className="text-xs text-emerald-400 hover:text-emerald-300">{t.latestReportLink}</Link>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {miDimensions.map(d => {
                      const pct = Math.round((scores[d.key] || 3) * 20);
                      return (
                        <div key={d.key} className="rounded-lg bg-navy-850/50 border border-navy-800/50 p-2 text-center">
                          <p className="text-[10px] text-slate-500 truncate">{labelOf(d)}</p>
                          <p className="text-sm font-mono" style={{ color: colors[d.label] }}>{pct}%</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

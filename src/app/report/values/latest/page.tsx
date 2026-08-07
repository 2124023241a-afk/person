"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import AssessmentInfoSection from "@/components/assessment-info-section";
import QualityWarning from "@/components/quality-warning";
import { VALUES_INFO } from "@/lib/assessment-info";
import { valueDimensions } from "@/lib/questions/values";
import { getValuesBalance, getValuesInsights } from "@/lib/values-report";
import { useI18n, useLang } from "@/lib/i18n";
import { VALUE_JA } from "@/lib/report-ja";
import { ValuesLatestData } from "@/lib/api-types";
import { ArrowRight, Compass, History, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "价值观报告",
  subtitle: "施瓦茨价值观理论",
  withComparison: " · 含对比",
  of: "第",
  print: "打印",
  history: "历史",
  retake: "重测",
  integratedBanner: "查看跨测评综合建议",
  profile: "价值观图谱",
  topValues: "核心价值",
  balance: "相对次要的价值",
  actions: "行动建议",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  note: "价值观反映的是优先级，而不是好坏。高分项是你做决定时最看重的，低分项只是相对不那么优先。",
  proActionsCta: "Pro 解锁行动建议",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Values Report",
  subtitle: "Schwartz Value Theory",
  withComparison: " - with comparison",
  of: "#",
  print: "Print",
  history: "History",
  retake: "Retake",
  integratedBanner: "View cross-assessment advice",
  profile: "Value Profile",
  topValues: "Core Values",
  balance: "Lower-Priority Values",
  actions: "Suggested Actions",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  note: "Values describe priorities, not good or bad. High scores are what matter most in your decisions; low scores are simply less central.",
  proActionsCta: "Unlock actions with Pro",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "価値観レポート",
  subtitle: "シュワルツの価値理論",
  withComparison: " · 前回と比較",
  of: "第",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  integratedBanner: "複合評価の総合アドバイスを見る",
  profile: "価値観プロフィール",
  topValues: "中核となる価値観",
  balance: "優先度の低い価値観",
  actions: "推奨アクション",
  noAssessment: "評価記録が見つかりませんでした。",
  takeAssessment: "評価を受ける",
  note: "価値観は「良い・悪い」ではなく優先順位を表します。高得点はあなたの決断で最も重視すること、低得点は単に中心ではないことを示します。",
  proActionsCta: "Proでアクションを解除",
};

export default function ValuesReport() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const { user } = useAuth();
  const isPro = user?.plan === "pro";
  const [data, setData] = useState<ValuesLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/values/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/values" className="text-pink-400 hover:text-pink-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const current = data.current;
  const previous = data.previous;
  const total = data.totalAssessments || 0;
  const currentScores = current as unknown as Record<string, number>;
  const previousScores = previous ? (previous as unknown as Record<string, number>) : null;
  const chartData = valueDimensions.map((d) => ({
    dimension: jaMode ? d.labelJa : zhMode ? d.labelZh : d.label,
    score: Math.round((currentScores[d.key] || 3) * 20),
    ...(previousScores ? { previous: Math.round((previousScores[d.key] || 3) * 20) } : {}),
  }));
  const insights = getValuesInsights(currentScores, 3);
  const balance = getValuesBalance(currentScores, 2);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-4xl mx-auto px-6 py-8 animate-fade-in">
        <Link href="/report/integrated" className="mb-6 flex items-center gap-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2.5 text-xs text-indigo-300 hover:bg-indigo-500/15 transition-colors">
          <Sparkles className="w-3.5 h-3.5" />
          {t.integratedBanner}
          <ArrowRight className="w-3.5 h-3.5 ml-auto" />
        </Link>
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}{previous ? t.withComparison : ""}</p></div>
          <div className="flex items-center gap-3">
            {total > 1 && <span className="text-xs text-slate-500">{t.of}{total} / {total}</span>}
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/values/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/values" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-pink-500/10 text-pink-400 border border-pink-500/20 hover:bg-pink-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <div className="mq-surface rounded-xl p-8 mb-10">
          <h2 className="text-sm font-semibold mb-6">{t.profile}</h2>
          <ResponsiveContainer width="100%" height={420}>
            <RadarChart data={chartData} cx="50%" cy="50%" outerRadius="72%" margin={{ top: 40, right: 40, bottom: 40, left: 40 }}>
              <PolarGrid stroke="#24252a" />
              <PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 10 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name={t.topValues} dataKey="score" stroke="#ec4899" fill="#ec4899" fillOpacity={0.25} />
              {previous && <Radar name={jaMode ? "前回" : zhMode ? "上次" : "Previous"} dataKey="previous" stroke="#52525b" fill="#52525b" fillOpacity={0.15} strokeDasharray="4 4" />}
            </RadarChart>
          </ResponsiveContainer>
          <p className="text-xs text-slate-500 text-center mt-3">{t.note}</p>
        </div>

        <section className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.topValues}</h2>
          <div className="space-y-3">
            {insights.map((item) => {
              const itemJa = VALUE_JA[item.key];
              const title = jaMode ? (itemJa?.title || item.titleEn) : zhMode ? item.titleZh : item.titleEn;
              const description = jaMode ? (itemJa?.description || item.descriptionEn) : zhMode ? item.descriptionZh : item.descriptionEn;
              const actions = jaMode ? (itemJa?.actions || item.actionsEn) : zhMode ? item.actionsZh : item.actionsEn;
              return (
              <div key={item.key} className="p-5 rounded-xl mq-surface">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center"><Compass className="w-4 h-4" /></div>
                    <span className="text-sm font-semibold">{title}</span>
                  </div>
                  <span className="text-xs font-mono text-pink-400">{item.score}%</span>
                </div>
                <p className="text-xs text-slate-400 mb-3">{description}</p>
                {isPro ? (
                  <>
                    <p className="text-[10px] text-slate-500 mb-1">{t.actions}</p>
                    <ul className="space-y-1.5">
                      {actions.map((a, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link href="/pricing" className="inline-flex items-center gap-1 text-[10px] text-pink-400 hover:text-pink-300">{t.proActionsCta}<ArrowRight className="w-3 h-3" /></Link>
                )}
              </div>
              );
            })}
          </div>
        </section>

        {balance.length > 0 && (
          <section className="mb-10">
            <h2 className="text-sm font-semibold mb-4">{t.balance}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {balance.map((item) => {
                const itemJa = VALUE_JA[item.key];
                const title = jaMode ? (itemJa?.title || item.titleEn) : zhMode ? item.titleZh : item.titleEn;
                const description = jaMode ? (itemJa?.description || item.descriptionEn) : zhMode ? item.descriptionZh : item.descriptionEn;
                return (
                <div key={item.key} className="p-4 rounded-xl mq-surface">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold">{title}</span>
                    <span className="text-xs font-mono text-slate-500">{item.score}%</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
                </div>
                );
              })}
            </div>
          </section>
        )}

        <AssessmentInfoSection info={VALUES_INFO} />
      </main>
    </div>
  );
}

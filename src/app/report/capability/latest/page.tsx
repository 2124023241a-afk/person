"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportActionPanel from "@/components/report-action-panel";
import QualityWarning from "@/components/quality-warning";
import { CAPABILITY_INFO } from "@/lib/assessment-info";
import { capabilityDimensions } from "@/lib/questions/capability";
import { getCapabilityGrowth, getCapabilityStrengths } from "@/lib/capability-report";
import { useI18n, useLang } from "@/lib/i18n";
import { CAP_JA } from "@/lib/report-ja";
import { CapabilityLatestData } from "@/lib/api-types";
import { ArrowRight, Dumbbell, History, Languages, Printer, RotateCcw, Sparkles, TrendingUp } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "综合能力档案报告",
  subtitle: "身体 · 语言 · 工作",
  withComparison: " · 含对比",
  of: "第",
  print: "打印",
  history: "历史",
  retake: "重测",
  integratedBanner: "查看跨测评综合建议",
  bodyMetrics: "身体基线",
  body: "身体与运动",
  language: "语言与沟通",
  work: "工作与执行",
  strengths: "优势能力",
  growth: "发展空间",
  actions: "行动建议",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  height: "身高",
  weight: "体重",
  age: "年龄",
  sleep: "睡眠",
  exercise: "运动/周",
  steps: "每日步数",
  notProvided: "未填写",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Capability Profile Report",
  subtitle: "Body · Language · Work",
  withComparison: " - with comparison",
  of: "#",
  print: "Print",
  history: "History",
  retake: "Retake",
  integratedBanner: "View cross-assessment advice",
  bodyMetrics: "Body Baseline",
  body: "Body & Athletic",
  language: "Language & Communication",
  work: "Work & Execution",
  strengths: "Top Capabilities",
  growth: "Growth Areas",
  actions: "Suggested Actions",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  height: "Height",
  weight: "Weight",
  age: "Age",
  sleep: "Sleep",
  exercise: "Exercise/wk",
  steps: "Daily steps",
  notProvided: "Not provided",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "総合能力プロフィールレポート",
  subtitle: "身体 · 言語 · 仕事",
  withComparison: " · 前回と比較",
  of: "第",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  integratedBanner: "複合評価の総合アドバイスを見る",
  bodyMetrics: "身体ベースライン",
  body: "身体・運動",
  language: "言語・コミュニケーション",
  work: "仕事・遂行",
  strengths: "強みの能力",
  growth: "成長領域",
  actions: "推奨アクション",
  noAssessment: "評価記録が見つかりませんでした。",
  takeAssessment: "評価を受ける",
  height: "身長",
  weight: "体重",
  age: "年齢",
  sleep: "睡眠",
  exercise: "運動/週",
  steps: "1日の歩数",
  notProvided: "未入力",
};

export default function CapabilityReport() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const [data, setData] = useState<CapabilityLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/capability/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/capability" className="text-rose-400 hover:text-rose-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const current = data.current;
  const total = data.totalAssessments || 0;
  const scores = current as unknown as Record<string, number>;
  const strengths = getCapabilityStrengths(scores, 3);
  const growth = getCapabilityGrowth(scores, 2);
  const capKeys = ["strength", "endurance", "flexibility", "coordination", "vocabulary", "expression", "comprehension", "planning", "focus", "collaboration", "adaptability"];
  const capOverall = Math.round((capKeys.reduce((s, k) => s + (scores[k] || 3), 0) / capKeys.length) * 20);
  const sections = [
    { key: "body", title: t.body, icon: <Dumbbell className="w-4 h-4" />, color: "bg-rose-500", dims: capabilityDimensions.filter((d) => d.section === "body") },
    { key: "language", title: t.language, icon: <Languages className="w-4 h-4" />, color: "bg-cyan-500", dims: capabilityDimensions.filter((d) => d.section === "language") },
    { key: "work", title: t.work, icon: <TrendingUp className="w-4 h-4" />, color: "bg-indigo-500", dims: capabilityDimensions.filter((d) => d.section === "work") },
  ];
  const metric = (label: string, value: number, unit = "") => (
    <div className="p-3 rounded-lg bg-navy-850/50 border border-navy-800/50 text-center">
      <p className="text-[10px] text-slate-500">{label}</p>
      <p className="text-sm font-mono text-slate-200 mt-1">{value > 0 ? value + unit : t.notProvided}</p>
    </div>
  );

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
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}</p></div>
          <div className="flex items-center gap-3">
            {total > 1 && <span className="text-xs text-slate-500">{t.of}{total} / {total}</span>}
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/report/capability/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link>
            <Link href="/assessment/capability" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <QualityWarning warnings={data.quality?.warnings || []} />

        <section className="mb-8">
          <h2 className="text-sm font-semibold mb-4">{t.bodyMetrics}</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {metric(t.height, current.heightCm, " cm")}
            {metric(t.weight, current.weightKg, " kg")}
            {metric(t.age, current.age)}
            {metric(t.sleep, current.sleepHours, " h")}
            {metric(t.exercise, current.exercisePerWeek)}
            {metric(t.steps, current.stepsPerDay)}
          </div>
        </section>

        <section className="space-y-6 mb-10">
          {sections.map((s) => (
            <div key={s.key} className="mq-surface rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-navy-800 text-slate-300 flex items-center justify-center">{s.icon}</div>
                <h2 className="text-sm font-semibold">{s.title}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {s.dims.map((d) => {
                  const pct = Math.round((scores[d.key] || 3) * 20);
                  return (
                    <div key={d.key}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-slate-300">{jaMode ? d.labelJa : zhMode ? d.labelZh : d.label}</span>
                        <span className="text-xs font-mono text-slate-500">{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                        <div className={"h-full rounded-full " + s.color} style={{ width: pct + "%" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <section className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.strengths}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {strengths.map((item) => {
              const itemJa = CAP_JA[item.key];
              const title = jaMode ? (itemJa?.title || item.titleEn) : zhMode ? item.titleZh : item.titleEn;
              const description = jaMode ? (itemJa?.description || item.descriptionEn) : zhMode ? item.descriptionZh : item.descriptionEn;
              const actions = jaMode ? (itemJa?.actions || item.actionsEn) : zhMode ? item.actionsZh : item.actionsEn;
              return (
              <div key={item.key} className="p-4 rounded-xl mq-surface">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-xs font-mono text-emerald-400">{item.score}%</span>
                </div>
                <p className="text-xs text-slate-500 mb-2">{description}</p>
                <p className="text-[10px] text-slate-500 mb-1">{t.actions}</p>
                <ul className="space-y-1">
                  {actions.map((a, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-xs text-slate-300 leading-relaxed"><span className="w-1 h-1 rounded-full bg-rose-400 mt-1.5 shrink-0" />{a}</li>
                  ))}
                </ul>
              </div>
              );
            })}
          </div>
        </section>

        {growth.length > 0 && (
          <section className="mb-10">
            <h2 className="text-sm font-semibold mb-4">{t.growth}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {growth.map((item) => {
                const itemJa = CAP_JA[item.key];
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

        <ReportActionPanel score={capOverall} />
        <AssessmentInfoSection info={CAPABILITY_INFO} />
      </main>
    </div>
  );
}

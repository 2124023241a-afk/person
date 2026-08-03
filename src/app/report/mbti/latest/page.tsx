"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { MBTI_INFO } from "@/lib/assessment-info";
import { buildMBTIReport } from "@/lib/mbti";
import type { MBTIReport, MBTIScores } from "@/lib/mbti";
import type { MBTILatestData } from "@/lib/api-types";
import { CAREER_ROLES } from "@/lib/job-fit";
import { useI18n, useLang } from "@/lib/i18n";
import { ArrowRight, Compass, Printer, RotateCcw, Sparkles, TrendingUp } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "MBTI 偏好报告",
  subtitle: "偏好指标 · 用于自我反思与职业探索",
  print: "打印",
  retake: "重测",
  integratedBanner: "查看跨测评综合建议",
  type: "你的类型",
  clarity: "偏好清晰度",
  preferences: "四组偏好",
  summary: "偏好解读",
  strengths: "优势",
  growth: "成长提示",
  careers: "相关方向",
  viewRole: "查看岗位",
  note: "MBTI 是偏好而非能力；不同时期可能变化，请结合真实经历使用。",
  weakNote: "你的偏好强度整体较弱，四字母结果可能受当下状态影响，建议把它当作探索线索而不是确定结论。",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测试",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "MBTI Preference Report",
  subtitle: "Preference indicator · for self-reflection and career exploration",
  print: "Print",
  retake: "Retake",
  integratedBanner: "View cross-assessment advice",
  type: "Your Type",
  clarity: "Preference Clarity",
  preferences: "Four Preference Pairs",
  summary: "Preference Interpretation",
  strengths: "Strengths",
  growth: "Growth Tips",
  careers: "Related Directions",
  viewRole: "View role",
  note: "MBTI describes preferences, not abilities, and can shift over time. Use it together with your real experiences.",
  weakNote: "Your preference strength is low overall, so the four-letter result may be influenced by your current state. Treat it as an exploration clue rather than a fixed conclusion.",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the test",
};

export default function MBTIReport() {
  const t = useI18n(zh, en);
  const { lang } = useLang();
  const zhMode = t === zh;
  const jaMode = lang === "ja";
  const [data, setData] = useState<MBTILatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/mbti/latest").then((r) => r.json()).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.noAssessment}</p><Link href="/assessment/mbti" className="text-purple-400 hover:text-purple-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const scores = data.current as unknown as MBTIScores;
  const report: MBTIReport = buildMBTIReport(scores);
  const barColor = (p: number) => p >= 70 ? "bg-purple-500" : p >= 55 ? "bg-purple-400/80" : "bg-slate-600";
  const avgClarity = Math.round(report.letters.reduce((sum, l) => sum + l.clarity, 0) / Math.max(1, report.letters.length));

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
            <button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
            <Link href="/assessment/mbti" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20 hover:bg-purple-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link>
          </div>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-navy-900/80 border border-purple-500/25 rounded-xl p-6 lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-purple-400" />
              <h2 className="text-sm font-semibold">{t.type}</h2>
            </div>
            <p className="text-5xl font-bold tracking-wide text-purple-400 mb-2">{report.type}</p>
            <p className="text-xs text-slate-400 mb-4">{report.letters.map((l) => jaMode ? l.labelJa : zhMode ? l.labelZh : l.labelEn).join(" · ")}</p>
            <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full" style={{ width: Math.min(100, 50 + Math.round(report.letters.reduce((a, l) => a + l.clarity, 0) / 2)) + "%" }} />
            </div>
          </div>
          <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.clarity}</h2>
            </div>
            <div className="space-y-2">
              {report.letters.map((l) => (
                <div key={l.dimension} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{jaMode ? l.labelJa : zhMode ? l.labelZh : l.labelEn}</span>
                  <span className="font-mono text-purple-300">{l.clarity}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-8">
          <h2 className="text-sm font-semibold mb-5">{t.preferences}</h2>
          <div className="space-y-4">
            {report.letters.map((l) => {
              const pA = l.percentA >= l.percentB ? l.percentA : l.percentB;
              const aIsChosen = l.percentA >= l.percentB;
              return (
                <div key={l.dimension}>
                  <div className="flex items-center justify-between mb-1 text-xs">
                    <span className={"font-medium " + (aIsChosen ? "text-purple-300" : "text-slate-500")}>{jaMode ? MBTI_POLES_LABELS[l.dimension][0].ja : zhMode ? MBTI_POLES_LABELS[l.dimension][0].zh : MBTI_POLES_LABELS[l.dimension][0].en} {l.percentA}%</span>
                    <span className={"font-medium " + (!aIsChosen ? "text-purple-300" : "text-slate-500")}>{jaMode ? MBTI_POLES_LABELS[l.dimension][1].ja : zhMode ? MBTI_POLES_LABELS[l.dimension][1].zh : MBTI_POLES_LABELS[l.dimension][1].en} {l.percentB}%</span>
                  </div>
                  <div className="h-2 bg-navy-850/50 rounded-full overflow-hidden flex">
                    <div className={barColor(pA)} style={{ width: pA + "%" }} />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 mt-4">{t.note}</p>
          {avgClarity < 20 && <p className="text-[11px] text-amber-400/90 mt-2">{t.weakNote}</p>}
        </section>

        <section className="mb-10">
          <h2 className="text-sm font-semibold mb-4">{t.summary}</h2>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">{jaMode ? report.summaryJa : zhMode ? report.summaryZh : report.summaryEn}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-navy-900/80 border border-emerald-500/20">
              <p className="text-[10px] uppercase tracking-wider text-emerald-400 mb-3">{t.strengths}</p>
              <ul className="space-y-2">
                {(jaMode ? report.strengthsJa : zhMode ? report.strengthsZh : report.strengthsEn).map((s, i) => (
                  <li key={i} className="text-xs text-slate-300 leading-relaxed flex gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />{s}</li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-xl bg-navy-900/80 border border-amber-500/20">
              <p className="text-[10px] uppercase tracking-wider text-amber-400 mb-3">{t.growth}</p>
              <ul className="space-y-2">
                {(jaMode ? report.growthJa : zhMode ? report.growthZh : report.growthEn).map((s, i) => (
                  <li key={i} className="text-xs text-slate-300 leading-relaxed flex gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {report.careerHints.length > 0 && (
          <section className="mb-10">
            <h2 className="text-sm font-semibold mb-4">{t.careers}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {report.careerHints.map((key) => {
                const role = CAREER_ROLES.find((r) => r.key === key);
                if (!role) return null;
                return (
                  <Link key={key} href={`/report/talent/${key}`} className="flex items-center justify-between gap-3 p-4 rounded-xl bg-navy-900/80 border border-navy-800/50 hover:border-purple-500/30 transition-colors">
                    <div>
                      <p className="text-sm font-semibold">{role.nameEn}<span className="text-slate-500 ml-1.5">{role.nameZh}</span></p>
                      <p className="text-xs text-slate-500 mt-0.5">{zhMode ? role.taglineZh : role.taglineEn}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-purple-400 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <AssessmentInfoSection info={MBTI_INFO} />
      </main>
    </div>
  );
}

const MBTI_POLES_LABELS: Record<string, Array<{ en: string; zh: string; ja: string }>> = {
  EI: [{ en: "E", zh: "E 外向", ja: "E 外向性" }, { en: "I", zh: "I 内向", ja: "I 内向性" }],
  SN: [{ en: "S", zh: "S 感觉", ja: "S 感覚" }, { en: "N", zh: "N 直觉", ja: "N 直感" }],
  TF: [{ en: "T", zh: "T 思考", ja: "T 思考" }, { en: "F", zh: "F 情感", ja: "F 感情" }],
  JP: [{ en: "J", zh: "J 判断", ja: "J 判断" }, { en: "P", zh: "P 知觉", ja: "P 知覚" }],
};

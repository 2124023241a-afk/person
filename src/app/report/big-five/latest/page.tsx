"use client";

import { useEffect, useState } from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { BigFiveLatestData } from "@/lib/api-types";
import { bigFiveDimensions } from "@/lib/questions/big-five";
import { getRecommendations } from "@/lib/recommendations";
import { recommendationsZh, recommendationTypeZh } from "@/lib/recommendations-zh";
import { recommendationsJa, recommendationTypeJa } from "@/lib/recommendations-ja";
import { translateWarning } from "@/lib/quality-zh";
import { translateWarningJa } from "@/lib/quality-ja";
import { useI18n, useLang } from "@/lib/i18n";
import AppHeader from "@/components/app-header";
import { useAuth } from "@/components/providers";
import ProLockedPanel from "@/components/pro-locked-panel";
import ReportToc from "@/components/report-toc";
import AssessmentInfoSection from "@/components/assessment-info-section";
import ReportActionPanel from "@/components/report-action-panel";
import NormFootnote from "@/components/norm-footnote";
import { BIG_FIVE_INFO } from "@/lib/assessment-info";
import Link from "next/link";
import { ArrowRight, History, Printer, RotateCcw, Sparkles } from "lucide-react";

const zh = {
  dashboard: "返回",
  title: "大五人格报告",
  subtitle: "OCEAN 模型",
  withComparison: " · 含对比",
  of: "第",
  print: "打印",
  history: "历史",
  retake: "重测",
  qualityNotice: "作答质量提示",
  profile: "人格画像",
  comparisonNote: "实线 = 本次，虚线 = 上次（",
  breakdown: "维度分析",
  percentileNote: "百分位（“top X%”）基于理论常模模型——详见下方方法论与局限。",
  topPct: "领先",
  previous: "上次：",
  recommendations: "个性化推荐",
  current: "本次",
  previousSeries: "上次",
  noAssessment: "未找到测评记录。",
  takeAssessment: "去做测评",
  integratedBanner: "查看跨测评综合建议",
  proLockedTitle: "Pro 专属：个性化推荐",
  proLockedDesc: "解锁基于你人格画像的书籍、课程、练习与职业方向建议。",
  proLockedCta: "查看 Pro 方案",
};

const en: typeof zh = {
  dashboard: "Dashboard",
  title: "Big Five Report",
  subtitle: "OCEAN Model",
  withComparison: " - with comparison",
  of: "#",
  print: "Print",
  history: "History",
  retake: "Retake",
  qualityNotice: "Response Quality Notice",
  profile: "Personality Profile",
  comparisonNote: "Solid = current, Dashed = previous (",
  breakdown: "Dimension Breakdown",
  percentileNote: 'Percentiles ("top X%") use a theoretical general-population model - see Methodology & Limitations.',
  topPct: "top",
  previous: "Previous: ",
  recommendations: "Personalized Recommendations",
  current: "Current",
  previousSeries: "Previous",
  noAssessment: "No assessment found.",
  takeAssessment: "Take the assessment",
  integratedBanner: "View cross-assessment advice",
  proLockedTitle: "Pro: Personalized Recommendations",
  proLockedDesc: "Unlock books, courses, exercises, and career directions matched to your personality profile.",
  proLockedCta: "View Pro plans",
};

const ja: typeof zh = {
  dashboard: "ダッシュボード",
  title: "ビッグファイブ性格レポート",
  subtitle: "OCEANモデル",
  withComparison: " · 前回と比較",
  of: "第",
  print: "印刷",
  history: "履歴",
  retake: "再受験",
  qualityNotice: "回答品質の注意",
  profile: "性格プロフィール",
  comparisonNote: "実線 = 今回、破線 = 前回（",
  breakdown: "次元分析",
  percentileNote: "百分位（「上位X%」）は理論的な一般集団モデルに基づきます。詳細は下の方法論と限界をご覧ください。",
  topPct: "上位",
  previous: "前回：",
  recommendations: "パーソナライズされたおすすめ",
  current: "今回",
  previousSeries: "前回",
  noAssessment: "評価記録が見つかりませんでした。",
  takeAssessment: "評価を受ける",
  integratedBanner: "複合評価の総合アドバイスを見る",
  proLockedTitle: "Pro限定：パーソナライズされたおすすめ",
  proLockedDesc: "あなたの性格プロフィールに合わせた書籍・コース・練習・キャリア提案を解除します。",
  proLockedCta: "Proプランを見る",
};

export default function BigFiveReport() {
  const t = useI18n(zh, en, ja);
  const zhMode = t === zh;
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const { user } = useAuth();
  const isPro = user?.plan === "pro";
  const [data, setData] = useState<BigFiveLatestData | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/assessment/big-five/latest").then(r => r.json()).then(d => { setData(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{minHeight:"calc(100vh - 56px)"}}><div className="text-center"><p className="text-slate-400 mb-4">{data?.error || t.noAssessment}</p><Link href="/assessment/big-five" className="text-indigo-400 hover:text-indigo-300">{t.takeAssessment}</Link></div></div></div>;
  }

  const current = data.current;
  const previous = data.previous;
  const percentiles = data.percentiles;
  const total = data.totalAssessments || 0;
  const quality = data.quality;

  const currentScores = current as unknown as Record<string, number>;
  const previousScores = previous ? (previous as unknown as Record<string, number>) : null;
  const displayScores: Record<string, number> = { ...currentScores, neuroticism: 6 - (currentScores.neuroticism || 3) };
  const previousDisplayScores: Record<string, number> | null = previousScores ? { ...previousScores, neuroticism: 6 - (previousScores.neuroticism || 3) } : null;

  const chartData = bigFiveDimensions.map(d => ({ dimension: jaMode ? d.labelJa : zhMode ? d.labelZh : d.label, score: Math.round((displayScores[d.key] || 3) * 20), full: 100, ...(previousDisplayScores ? { previous: Math.round((previousDisplayScores[d.key] || 3) * 20) } : {}) }));

  const scores: Record<string,number> = {};
  bigFiveDimensions.forEach(d => { scores[d.key] = currentScores[d.key] || 3; });
  const recs = getRecommendations(scores, 5);
  const tocItems = [
    { id: "profile", label: t.profile },
    { id: "breakdown", label: t.breakdown },
    { id: "recommendations", label: t.recommendations },
  ];

  const getLevel = (s: number) => s >= 4.2 ? { l: jaMode ? "非常に高い" : zhMode ? "极高" : "Very High", c: "text-emerald-400" } : s >= 3.4 ? { l: jaMode ? "高い" : zhMode ? "高" : "High", c: "text-emerald-300" } : s >= 2.6 ? { l: jaMode ? "中程度" : zhMode ? "中等" : "Moderate", c: "text-amber-400" } : s >= 1.8 ? { l: jaMode ? "低い" : zhMode ? "低" : "Low", c: "text-orange-400" } : { l: jaMode ? "非常に低い" : zhMode ? "极低" : "Very Low", c: "text-red-400" };

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <Link href="/report/integrated" className="mb-6 flex items-center gap-2 rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-4 py-2.5 text-xs text-indigo-300 hover:bg-indigo-500/15 transition-colors">
          <Sparkles className="w-3.5 h-3.5" />
          {t.integratedBanner}
          <ArrowRight className="w-3.5 h-3.5 ml-auto" />
        </Link>
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-2xl font-semibold mb-1">{t.title}</h1><p className="text-sm text-slate-400">{t.subtitle}{previous ? t.withComparison : ""}</p></div>
          <div className="flex items-center gap-3">{total > 1 && <span className="text-xs text-slate-500">{t.of}{total} / {total}</span>}<button onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button><Link href="/report/big-five/history" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-slate-500/10 text-slate-400 border border-slate-500/20 hover:bg-slate-500/20 transition-colors"><History className="w-3.5 h-3.5" />{t.history}</Link><Link href="/assessment/big-five" className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"><RotateCcw className="w-3.5 h-3.5" />{t.retake}</Link></div>
        </div>

        {quality && quality.warnings && quality.warnings.length > 0 && (
          <div className="mb-6 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <p className="text-xs text-amber-400 font-medium mb-1">{t.qualityNotice}</p>
            {quality.warnings.map((w: string, i: number) => <p key={i} className="text-xs text-amber-400/80">{jaMode ? translateWarningJa(w) : zhMode ? translateWarning(w) : w}</p>)}
          </div>
        )}

        <ReportToc items={tocItems} />

        <div id="profile" className="mq-surface rounded-xl p-8 mb-10">
          <h2 className="text-sm font-semibold mb-6">{t.profile}</h2>
          <ResponsiveContainer width="100%" height={400}><RadarChart data={chartData} cx="50%" cy="50%" outerRadius="72%" margin={{ top: 40, right: 40, bottom: 40, left: 40 }}><PolarGrid stroke="#2b282e" /><PolarAngleAxis dataKey="dimension" tick={{ fill: "#9b9ca1", fontSize: 12 }} /><PolarRadiusAxis domain={[0,100]} tick={false} axisLine={false} /><Radar name={t.current} dataKey="score" stroke="#24b3a6" fill="#24b3a6" fillOpacity={0.3} />{previous && <Radar name={t.previousSeries} dataKey="previous" stroke="#52525b" fill="#52525b" fillOpacity={0.15} strokeDasharray="4 4" />}</RadarChart></ResponsiveContainer>
          {previous && <p className="text-xs text-slate-500 text-center mt-2">{t.comparisonNote}{new Date(previous.createdAt).toLocaleDateString()})</p>}
        </div>

        <div id="breakdown" className="space-y-4 mb-10"><div className="flex items-baseline justify-between gap-4"><h2 className="text-sm font-semibold">{t.breakdown}</h2><p className="text-[10px] text-slate-500 text-right">{t.percentileNote}</p></div>
          {bigFiveDimensions.map(d => {
            const s = displayScores[d.key] || 3;
            const ps = previousDisplayScores ? previousDisplayScores[d.key] : null;
            const pct = Math.round(s*20);
            const ppct = ps ? Math.round(ps*20) : null;
            const lvl = getLevel(s);
            const delta = ppct ? pct - ppct : 0;
            const pctl = percentiles ? percentiles[d.key] : null;
            return (
              <div key={d.key} className="p-4 rounded-lg mq-surface">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="text-sm font-medium">{jaMode ? d.labelJa : zhMode ? d.labelZh : d.label}</span>{!jaMode && <span className="text-xs text-slate-500">{zhMode ? d.label : d.labelZh}</span>}</div>
                  <div className="flex items-center gap-3">
                    {pctl !== null && <span className="text-[10px] text-slate-500">{t.topPct} {100-pctl}%</span>}
                    {ppct && delta !== 0 && <span className={"text-xs font-mono "+(delta>0?"text-emerald-400":"text-red-400")}>{delta>0?"+":""}{delta}%</span>}
                    <span className={"text-xs font-medium "+lvl.c}>{lvl.l}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-navy-850/50 rounded-full overflow-hidden relative"><div className="h-full bg-indigo-500 rounded-full" style={{width:pct+"%"}} />{ppct && ppct !== pct && <div className="absolute top-1/2 -translate-y-1/2 w-0.5 h-3 bg-slate-400" style={{left:ppct+"%"}} />}</div>
                {ppct && <p className="text-[10px] text-slate-500 mt-1">{t.previous}{ppct}%</p>}
              </div>
            );
          })}
        </div>

        {isPro && recs.length > 0 && (
          <div id="recommendations" className="mb-10"><h2 className="text-sm font-semibold mb-4">{t.recommendations}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recs.map((rec, i) => {
                const recZh = zhMode ? recommendationsZh[rec.title] : null;
                const recJa = jaMode ? recommendationsJa[rec.title] : null;
                const recText = recJa ? recJa : recZh ? recZh : null;
                return (
                <div key={i} className="p-4 rounded-lg mq-surface hover:border-navy-700/50 transition-colors">
                  <div className="flex items-center gap-2 mb-1"><span className={"text-[10px] px-1.5 py-0.5 rounded font-medium " + (rec.type==="book"?"bg-indigo-500/20 text-indigo-400":rec.type==="course"?"bg-emerald-500/20 text-emerald-400":rec.type==="exercise"?"bg-amber-500/20 text-amber-400":"bg-pink-500/20 text-pink-400")}>{jaMode ? recommendationTypeJa[rec.type] : zhMode ? recommendationTypeZh[rec.type] : rec.type}</span><span className="text-xs font-medium">{recText ? recText.title : rec.title}</span></div>
                  <p className="text-xs text-slate-500 leading-relaxed">{recText ? recText.description : rec.description}</p>
                </div>
              ); })}
            </div>
          </div>
        )}
        {!isPro && <ProLockedPanel title={t.proLockedTitle} desc={t.proLockedDesc} cta={t.proLockedCta} />}
        <NormFootnote norm={data.norm} />
        <ReportActionPanel score={Math.round(bigFiveDimensions.reduce((s, d) => s + (displayScores[d.key] || 3) * 20, 0) / bigFiveDimensions.length)} />
        <AssessmentInfoSection info={BIG_FIVE_INFO} />
      </main>
    </div>
  );
}

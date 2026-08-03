"use client";

import Link from "next/link";
import SampleRadar from "@/components/sample-radar";
import AssessmentInfoSection from "@/components/assessment-info-section";
import { LangToggle, useI18n } from "@/lib/i18n";
import { BIG_FIVE_INFO } from "@/lib/assessment-info";
import { getRecommendations } from "@/lib/recommendations";
import { bigFiveDimensions } from "@/lib/questions/big-five";

// Sample data for the report preview. Explicitly labeled as demo, not real results.
const sampleScores: Record<string, number> = {
  openness: 3.6,
  conscientiousness: 3.2,
  extraversion: 2.4,
  agreeableness: 4.0,
  neuroticism: 1.8,
};

const radarData = [
  { labelZh: "经验开放性", labelEn: "Openness", value: 72 },
  { labelZh: "尽责性", labelEn: "Conscientiousness", value: 64 },
  { labelZh: "外向性", labelEn: "Extraversion", value: 48 },
  { labelZh: "宜人性", labelEn: "Agreeableness", value: 80 },
  { labelZh: "情绪稳定性", labelEn: "Emotional Stability", value: 36 },
];

const zh = {
  pricing: "会员方案",
  register: "免费开始测评",
  sampleBadge: "示例报告 · 演示数据，非真实测评结果",
  title: "大五人格示例报告",
  subtitle: "OCEAN 模型 · 真实报告包含你的个性化数据与全部解读",
  profileTitle: "人格画像",
  dimensionTitle: "维度解读",
  recommendationTitle: "个性化推荐",
  ctaTitle: "这是你的示例报告",
  ctaDesc: "完成真实测评后，你将获得自己的完整报告：维度解读、百分位对照、历史趋势，以及基于你结果生成的个性化推荐。",
  ctaPrimary: "免费开始测评 →",
  backHome: "返回首页",
  veryHigh: "非常高",
  high: "较高",
  moderate: "中等",
  low: "较低",
  veryLow: "非常低",
  typeBook: "书籍",
  typeCourse: "课程",
  typeExercise: "练习",
  typeCareer: "职业方向",
};

const en: typeof zh = {
  pricing: "Membership",
  register: "Start Free Assessment",
  sampleBadge: "Sample report · Demo data, not a real assessment result",
  title: "Big Five Sample Report",
  subtitle: "OCEAN Model · Your real report includes personalized data and full interpretation",
  profileTitle: "Personality Profile",
  dimensionTitle: "Dimension Breakdown",
  recommendationTitle: "Personalized Recommendations",
  ctaTitle: "This is your sample report",
  ctaDesc: "After completing a real assessment, you get a full report: dimension interpretation, percentile comparison, history trends, and personalized recommendations generated from your results.",
  ctaPrimary: "Start Free Assessment →",
  backHome: "Back to home",
  veryHigh: "Very High",
  high: "High",
  moderate: "Moderate",
  low: "Low",
  veryLow: "Very Low",
  typeBook: "Book",
  typeCourse: "Course",
  typeExercise: "Exercise",
  typeCareer: "Career",
};

const interpretationsZh: Record<string, string> = {
  openness: "对新鲜想法和多元体验持开放态度，喜欢深度思考与探索。",
  conscientiousness: "平衡的自我管理：有目标感，也允许灵活调整。",
  extraversion: "偏内向偏好：在独处和小范围交流中更有能量。",
  agreeableness: "高宜人性：共情力强，擅长合作与化解冲突。",
  neuroticism: "情绪稳定性较高：压力下较从容，恢复快。",
};

const interpretationsEn: Record<string, string> = {
  openness: "Open to new ideas and varied experiences; enjoys depth and exploration.",
  conscientiousness: "Balanced self-management: goal-oriented while staying flexible.",
  extraversion: "Prefers quieter settings: recharges in solitude and small-group interaction.",
  agreeableness: "Highly agreeable: strong empathy, cooperation, and conflict resolution.",
  neuroticism: "Emotionally stable: calm under pressure and quick to recover.",
};

const typeLabels: Record<string, keyof typeof zh> = {
  book: "typeBook",
  course: "typeCourse",
  exercise: "typeExercise",
  career: "typeCareer",
};

type LevelKey = "veryHigh" | "high" | "moderate" | "low" | "veryLow";

function level(s: number): { l: LevelKey; c: string } {
  const l: LevelKey = s >= 4.2 ? "veryHigh" : s >= 3.4 ? "high" : s >= 2.6 ? "moderate" : s >= 1.8 ? "low" : "veryLow";
  const c = s >= 4.2 ? "text-emerald-400" : s >= 3.4 ? "text-emerald-300" : s >= 2.6 ? "text-amber-400" : s >= 1.8 ? "text-orange-400" : "text-red-400";
  return { l, c };
}

export default function ReportPreview() {
  const t = useI18n(zh, en);
  const zhMode = t === zh;
  const recs = getRecommendations(sampleScores, 4);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <header className="sticky top-0 z-10 bg-navy-950/85 backdrop-blur-md border-b border-navy-800/60">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">MQ</div>
            <span className="text-sm font-medium text-slate-300">MindQuest</span>
          </Link>
          <div className="flex items-center gap-3">
            <LangToggle />
            <Link href="/pricing" className="text-xs text-slate-400 hover:text-slate-200 transition-colors">{t.pricing}</Link>
            <Link href="/register" className="text-xs px-3 py-1.5 rounded-md bg-indigo-500 text-white hover:bg-indigo-400 transition-colors">{t.register}</Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <span className="inline-block text-[10px] px-2 py-0.5 rounded bg-slate-500/20 text-slate-400 border border-slate-500/30 mb-3">{t.sampleBadge}</span>
          <h1 className="text-2xl font-semibold mb-1">{t.title}</h1>
          <p className="text-sm text-slate-400">{t.subtitle}</p>
        </div>

        <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-8 mb-10">
          <h2 className="text-sm font-semibold mb-6">{t.profileTitle}</h2>
          <div className="flex justify-center mb-4"><SampleRadar data={radarData} size={300} lang={zhMode ? "zh" : "en"} /></div>
        </div>

        <div className="space-y-4 mb-10">
          <h2 className="text-sm font-semibold">{t.dimensionTitle}</h2>
          {bigFiveDimensions.map(d => {
            const s = sampleScores[d.key];
            const pct = Math.round(s * 20);
            const lvl = level(s);
            return (
              <div key={d.key} className="p-4 rounded-lg bg-navy-900/80 border border-navy-800/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="text-sm font-medium">{zhMode ? d.labelZh : d.label}</span><span className="text-xs text-slate-500">{zhMode ? d.label : d.labelZh}</span></div>
                  <div className="flex items-center gap-3"><span className={"text-xs font-medium " + lvl.c}>{t[lvl.l]}</span><span className="text-xs font-mono text-slate-300">{pct}%</span></div>
                </div>
                <div className="w-full h-2 bg-navy-850/50 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 rounded-full" style={{ width: pct + "%" }} /></div>
                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">{zhMode ? interpretationsZh[d.key] : interpretationsEn[d.key]}</p>
              </div>
            );
          })}
        </div>

        {recs.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm font-semibold mb-4">{t.recommendationTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recs.map((rec, i) => (
                <div key={i} className="p-4 rounded-lg bg-navy-900/80 border border-navy-800/50">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={"text-[10px] px-1.5 py-0.5 rounded font-medium " + (rec.type === "book" ? "bg-indigo-500/20 text-indigo-400" : rec.type === "course" ? "bg-emerald-500/20 text-emerald-400" : rec.type === "exercise" ? "bg-amber-500/20 text-amber-400" : "bg-pink-500/20 text-pink-400")}>{t[typeLabels[rec.type] || "typeCareer"]}</span>
                    <span className="text-xs font-medium">{rec.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{rec.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <AssessmentInfoSection info={BIG_FIVE_INFO} />

        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-8 text-center mb-10">
          <h2 className="text-lg font-semibold mb-2">{t.ctaTitle}</h2>
          <p className="text-sm text-slate-400 mb-6 leading-relaxed">{t.ctaDesc}</p>
          <div className="flex gap-3 justify-center">
            <Link href="/register" className="px-6 py-3 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.ctaPrimary}</Link>
            <Link href="/" className="px-6 py-3 rounded-lg border border-slate-600 text-slate-200 text-sm font-semibold hover:bg-slate-700 transition-colors">{t.backHome}</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

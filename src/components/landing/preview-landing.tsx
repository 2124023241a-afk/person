"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import SampleRadar from "@/components/sample-radar";
import LandingFooter from "@/components/landing/landing-footer";
import { CheckCircle2 } from "lucide-react";
import { useI18n, useLang } from "@/lib/i18n";
import { sampleRadarData, assessmentsFor, trustPointsFor } from "@/components/landing/landing-data";

const zh = {
  badge: "测完马上看到这张图",
  heroTitleA: "你的能力雷达图，",
  heroTitleB: "30 分钟内",
  heroTitleC: "测出来",
  heroSub: "六项测评覆盖人格、智能、价值观、情商、能力与认知，结果自动生成可视化报告——得分可对比、可追踪、可分享，让成长看得见。",
  ctaPrimary: "免费开始测评 →",
  ctaSecondary: "看完整示例报告",
  ctaDemo: "试试 Demo",
  stat1a: "5 维", stat1b: "人格画像",
  stat2a: "8 种", stat2b: "智能图谱",
  stat3a: "3 项", stat3b: "认知能力",
  stat4a: "历史", stat4b: "趋势对比",
  cardLabel: "你的能力画像",
  cardSub: "Big Five 人格 · 示例",
  sample: "示例数据",
  featureTitle: "报告里有什么",
  featureSub: "不是一张图就结束——每一步都有解读和行动建议。",
  features: [
    { title: "可视化画像", desc: "雷达图 + 维度条形图，一眼看懂自己的强弱项分布。" },
    { title: "人群百分位", desc: "得分在人群中的相对位置，知道自己处于什么水平。" },
    { title: "历史趋势", desc: "多次测评自动对比，看到自己的成长曲线。" },
    { title: "行动推荐", desc: "基于结果的书籍、课程与练习建议，把洞察变成行动。" },
  ],
  matrixTitle: "六项测评，从不同角度认识自己",
  matrixSub: "人格看「我是谁」，智能看「我擅长什么」，认知看「我目前的能力水平」。",
  go: "去测评 →",
  trustTitle: "结果靠谱吗？",
  finalTitle: "现在就测，30 分钟后看到你的画像",
  finalSub: "免费注册即可开始，中途退出也能接着测。",
};

const en: typeof zh = {
  badge: "See this chart right after you finish",
  heroTitleA: "Get your ability radar chart in",
  heroTitleB: "30 minutes",
  heroTitleC: "",
  heroSub: "Six assessments covering personality, intelligence, values, EQ, capability, and cognition generate a visual report automatically - scores you can compare, track, and share.",
  ctaPrimary: "Start Free Assessment →",
  ctaSecondary: "See the Full Sample Report",
  ctaDemo: "Try the Demo",
  stat1a: "5", stat1b: "personality traits",
  stat2a: "8", stat2b: "intelligence profiles",
  stat3a: "3", stat3b: "cognitive abilities",
  stat4a: "History", stat4b: "trend comparison",
  cardLabel: "Your ability profile",
  cardSub: "Big Five personality · sample",
  sample: "Sample data",
  featureTitle: "What's inside the report",
  featureSub: "It's not just one chart - every section comes with interpretation and actionable advice.",
  features: [
    { title: "Visual profile", desc: "Radar and bar charts show your strengths and gaps at a glance." },
    { title: "Percentile ranking", desc: "Know where your scores sit relative to the population." },
    { title: "History & trends", desc: "Multiple attempts are compared automatically to show growth." },
    { title: "Actionable recommendations", desc: "Books, courses, and exercises matched to your results." },
  ],
  matrixTitle: "Six assessments, six angles on who you are",
  matrixSub: "Personality shows who you are, intelligence shows what you excel at, cognition shows your current ability level.",
  go: "Take it →",
  trustTitle: "Are the results reliable?",
  finalTitle: "Take it now and see your profile in 30 minutes",
  finalSub: "Register free to start; you can pause and resume anytime.",
};

const previewRowsZh = [
  { label: "经验开放性", value: 72 },
  { label: "宜人性", value: 80 },
  { label: "尽责性", value: 64 },
  { label: "外向性", value: 48 },
  { label: "情绪稳定性", value: 38 },
];

const previewRowsEn = [
  { label: "Openness", value: 72 },
  { label: "Agreeableness", value: 80 },
  { label: "Conscientiousness", value: 64 },
  { label: "Extraversion", value: 48 },
  { label: "Emotional Stability", value: 38 },
];

export default function PreviewLanding() {
  const t = useI18n(zh, en);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const assessments = assessmentsFor(lang);
  const trustPoints = trustPointsFor(lang);
  const rows = zhMode ? previewRowsZh : previewRowsEn;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 mq-hero-wash" />
          <div className="pointer-events-none absolute inset-0 mq-hero-grid opacity-25" />
          <div className="pointer-events-none absolute inset-0 mq-dotgrid opacity-30" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden">
            <div className="mq-hero-radar w-[min(92vw,760px)] h-[min(92vw,760px)] translate-y-[18%]">
              <SampleRadar data={sampleRadarData} lang={lang} />
            </div>
          </div>
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-36">
            <div className="max-w-2xl animate-fade-up">
              <div className="mq-chip mb-6">
                <span className="mq-pulse-dot w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {t.badge}
              </div>
              <h1 className="text-4xl sm:text-6xl font-bold leading-[1.08] mb-6">
                {t.heroTitleA} <span className="mq-gradient-text">{t.heroTitleB}</span> {t.heroTitleC}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">{t.heroSub}</p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/register" className="mq-primary-btn px-5 sm:px-8 py-3.5">{t.ctaPrimary}</Link>
                <Link href="/report/preview" className="mq-ghost-btn px-5 sm:px-8 py-3.5">{t.ctaSecondary}</Link>
                <Link href="/demo" className="mq-ghost-btn px-5 sm:px-8 py-3.5">{t.ctaDemo}</Link>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs text-slate-400 mb-8">
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat1a}</strong> {t.stat1b}</span>
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat2a}</strong> {t.stat2b}</span>
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat3a}</strong> {t.stat3b}</span>
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat4a}</strong> {t.stat4b}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-w-xl">
                {rows.map(r => (
                  <div key={r.label} className="mq-chip justify-center">
                    <span>{r.label}</span>
                    <span className="mq-numeral text-indigo-400">{r.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-navy-800/60 bg-navy-900/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <h2 className="text-2xl md:text-3xl font-bold">{t.featureTitle}</h2>
            </div>
            <p className="text-sm text-slate-400 mb-12">{t.featureSub}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mq-stagger">
              {t.features.map(f => (
                <div key={f.title} className="mq-surface mq-surface-hover p-5 rounded-xl">
                  <h3 className="text-sm font-semibold mb-2">{f.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <h2 className="text-2xl md:text-3xl font-bold">{t.matrixTitle}</h2>
          </div>
          <p className="text-sm text-slate-400 mb-12">{t.matrixSub}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mq-stagger">
            {assessments.map(a => (
              <div key={a.key} className={"mq-surface mq-surface-hover p-6 rounded-xl " + a.border + " flex flex-col group"}>
                <div className={"inline-flex self-start text-[10px] px-2 py-0.5 rounded-full font-medium mb-4 " + a.bg + " " + a.color}>{a.tag}</div>
                <h3 className="font-semibold text-sm mb-2">{a.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed flex-1 mb-5">{a.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-500">{a.time}</span>
                  <Link href={a.href} className={"text-xs font-medium hover:opacity-80 " + a.color}>{t.go}</Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
          <div className="mq-surface rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <h2 className="text-lg md:text-xl font-bold">{t.trustTitle}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trustPoints.map(tp => (
                <div key={tp.title}>
                  <h3 className="text-sm font-semibold text-teal-400 mb-2 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" />{tp.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{tp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 pb-28 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.finalTitle}</h2>
          <p className="text-sm text-slate-400 mb-10">{t.finalSub}</p>
          <div className="flex gap-4 justify-center">
            <Link href="/register" className="mq-primary-btn px-5 sm:px-8 py-3.5">{t.ctaPrimary}</Link>
            <Link href="/report/preview" className="mq-ghost-btn px-5 sm:px-8 py-3.5">{t.ctaSecondary}</Link>
            <Link href="/demo" className="mq-ghost-btn px-5 sm:px-8 py-3.5">{t.ctaDemo}</Link>
          </div>
        </section>
      </main>
      <LandingFooter variant="preview" />
    </div>
  );
}

"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import SampleRadar from "@/components/sample-radar";
import LandingFooter from "@/components/landing/landing-footer";
import { useI18n, useLang } from "@/lib/i18n";
import { sampleRadarData, assessmentsFor, trustPointsFor, reportFeaturesFor } from "@/components/landing/landing-data";

const zh = {
  badge: "基于 IPIP 学术框架 · 含注意力校验 · 无广告",
  heroTitleA: "看懂自己，从一份",
  heroTitleB: "科学",
  heroTitleC: "的测评开始",
  heroSub: "人格、智能、价值观、情商、能力与认知，一次测清——报告可复测、可追踪、可分享，而不是测完就忘的标签。",
  ctaPrimary: "免费开始测评 →",
  ctaSecondary: "先看示例报告",
  stat1a: "6", stat1b: "项科学测评",
  stat2a: "200+", stat2b: "道题 · 全题型",
  stat3a: "可复测", stat3b: "长期追踪",
  stat4a: "无广告", stat4b: "纯净体验",
  previewLabel: "示例报告预览",
  previewTitle: "Big Five 人格画像",
  matrixTitle: "六大测评，覆盖「我是谁」的完整拼图",
  matrixSub: "从稳定的人格特质，到多元的智能偏好，再到可量化的认知能力。",
  go: "去测评 →",
  reportTitle: "结果不是标签，是一份可以长期使用的报告",
  reportSub: "每次测评都沉淀为你的个人发展档案，越测越懂自己。",
  trustTitle: "为什么可以信任这份测评",
  trustSub: "心理测评最大的风险是「随便生成的结果」——我们用可验证的方法论来回答。",
  finalTitle: "现在开始，认识更完整的自己",
  finalSub: "免费注册即可开始第一个测评，全程约 10 分钟。",
};

const en: typeof zh = {
  badge: "IPIP academic framework · Attention checks · No ads",
  heroTitleA: "Understand yourself with a",
  heroTitleB: "scientific",
  heroTitleC: "assessment",
  heroSub: "Personality, intelligence, values, EQ, capability, and cognition in one place - reports you can retake, track, and share, not a label you forget.",
  ctaPrimary: "Start Free Assessment →",
  ctaSecondary: "See a Sample Report",
  stat1a: "6", stat1b: "scientific assessments",
  stat2a: "200+", stat2b: "items · all formats",
  stat3a: "Retakeable", stat3b: "tracked over time",
  stat4a: "Ad-free", stat4b: "clean experience",
  previewLabel: "Sample report preview",
  previewTitle: "Big Five personality profile",
  matrixTitle: "Six assessments, one complete picture of who you are",
  matrixSub: "From stable personality traits to diverse intellectual strengths and measurable cognitive ability.",
  go: "Take it →",
  reportTitle: "Results are not labels - they are a report you can keep using",
  reportSub: "Every attempt builds your personal development profile.",
  trustTitle: "Why you can trust this assessment",
  trustSub: "The biggest risk in psychometric tests is a random result - we answer with verifiable methodology.",
  finalTitle: "Start now and get to know the fuller you",
  finalSub: "Register free and begin your first assessment in about 10 minutes.",
};

export default function AuthorityLanding() {
  const t = useI18n(zh, en);
  const { lang } = useLang();
  const zhMode = lang === "zh";
  const assessments = assessmentsFor(lang);
  const trustPoints = trustPointsFor(lang);
  const reportFeatures = reportFeaturesFor(lang);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader />
      <main>
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] text-slate-400 border border-slate-700 rounded-full px-3 py-1 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              {t.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-6">
              {t.heroTitleA} <span className="text-indigo-400">{t.heroTitleB}</span> {t.heroTitleC}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">{t.heroSub}</p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/register" className="px-8 py-3.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-400 transition-colors shadow-lg shadow-indigo-500/20">{t.ctaPrimary}</Link>
              <Link href="/report/preview" className="px-8 py-3.5 rounded-lg border border-slate-600 text-slate-200 font-semibold hover:bg-slate-700 transition-colors">{t.ctaSecondary}</Link>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs text-slate-400">
              <span><strong className="text-slate-200 font-semibold">{t.stat1a}</strong> {t.stat1b}</span>
              <span><strong className="text-slate-200 font-semibold">{t.stat2a}</strong> {t.stat2b}</span>
              <span><strong className="text-slate-200 font-semibold">{t.stat3a}</strong> {t.stat3b}</span>
              <span><strong className="text-slate-200 font-semibold">{t.stat4a}</strong> {t.stat4b}</span>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="bg-navy-900/80 border border-navy-800/50 rounded-2xl p-6 w-full max-w-sm">
              <p className="text-xs text-slate-500 mb-1">{t.previewLabel}</p>
              <p className="text-sm font-medium text-slate-200 mb-4">{t.previewTitle}</p>
              <SampleRadar data={sampleRadarData} lang={lang} />
              <div className="mt-4 space-y-2 text-[11px] text-slate-400">
                <div className="flex items-center justify-between"><span>{zhMode ? "经验开放性" : "Openness"}</span><span className="font-mono text-indigo-400">72%</span></div>
                <div className="flex items-center justify-between"><span>{zhMode ? "宜人性" : "Agreeableness"}</span><span className="font-mono text-indigo-400">80%</span></div>
                <div className="flex items-center justify-between"><span>{zhMode ? "外向性" : "Extraversion"}</span><span className="font-mono text-indigo-400">48%</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <h2 className="text-2xl font-bold mb-2">{t.matrixTitle}</h2>
          <p className="text-sm text-slate-400 mb-10">{t.matrixSub}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {assessments.map(a => (
              <div key={a.key} className={"p-6 rounded-xl bg-navy-900 border " + a.border + " hover:border-slate-600 transition-colors flex flex-col"}>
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

        <section className="border-y border-navy-800/60 bg-navy-900/40">
          <div className="max-w-6xl mx-auto px-6 py-20">
            <h2 className="text-2xl font-bold mb-2">{t.reportTitle}</h2>
            <p className="text-sm text-slate-400 mb-10">{t.reportSub}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {reportFeatures.map(f => (
                <div key={f.title} className="p-5 rounded-xl bg-navy-900/80 border border-navy-800/50">
                  <h3 className="text-sm font-semibold mb-2">{f.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-bold mb-2">{t.trustTitle}</h2>
          <p className="text-sm text-slate-400 mb-10">{t.trustSub}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustPoints.map(tp => (
              <div key={tp.title} className="p-6 rounded-xl bg-navy-900 border border-navy-800">
                <h3 className="text-sm font-semibold text-emerald-400 mb-2">✓ {tp.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tp.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-24 text-center">
          <h2 className="text-3xl font-bold mb-4">{t.finalTitle}</h2>
          <p className="text-sm text-slate-400 mb-10">{t.finalSub}</p>
          <div className="flex gap-4 justify-center">
            <Link href="/register" className="px-8 py-3.5 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-400 transition-colors shadow-lg shadow-indigo-500/20">{t.ctaPrimary}</Link>
            <Link href="/report/preview" className="px-8 py-3.5 rounded-lg border border-slate-600 text-slate-200 font-semibold hover:bg-slate-700 transition-colors">{t.ctaSecondary}</Link>
          </div>
        </section>
      </main>
      <LandingFooter variant="authority" />
    </div>
  );
}

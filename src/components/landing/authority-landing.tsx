"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import SampleRadar from "@/components/sample-radar";
import LandingFooter from "@/components/landing/landing-footer";
import PlatformEvidenceBand from "@/components/landing/platform-evidence-band";
import { CheckCircle2 } from "lucide-react";
import { useI18n, useLang } from "@/lib/i18n";
import { sampleRadarData, assessmentsFor, trustPointsFor, reportFeaturesFor } from "@/components/landing/landing-data";

const zh = {
  badge: "基于 IPIP 学术框架 · 含注意力校验 · 无广告",
  heroTitleA: "看懂自己，从一份",
  heroTitleB: "研究支持",
  heroTitleC: "的测评开始",
  heroSub: "人格、智能、价值观、情商、能力与认知，一次测清——报告可复测、可追踪、可分享，而不是测完就忘的标签。",
  ctaPrimary: "免费开始测评 →",
  ctaSecondary: "先看示例报告",
  ctaDemo: "试试 Demo",
  stat1a: "6",   stat1b: "项研究支持的测评",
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
  heroTitleB: "research-based",
  heroTitleC: "assessment",
  heroSub: "Personality, intelligence, values, EQ, capability, and cognition in one place - reports you can retake, track, and share, not a label you forget.",
  ctaPrimary: "Start Free Assessment →",
  ctaSecondary: "See a Sample Report",
  ctaDemo: "Try the Demo",
  stat1a: "6",   stat1b: "research-based assessments",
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
                <span className="mq-pulse-dot w-1.5 h-1.5 rounded-full bg-indigo-400" />
                {t.badge}
              </div>
              <h1 className="text-4xl sm:text-6xl font-bold leading-[1.08] mb-6">
                {t.heroTitleA} <span className="mq-gradient-text">{t.heroTitleB}</span> {t.heroTitleC}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">{t.heroSub}</p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/register" data-track-event="landing_start_free" data-track-label="hero" className="mq-primary-btn px-5 sm:px-8 py-3.5">{t.ctaPrimary}</Link>
                <Link href="/report/preview" data-track-event="landing_sample_report" data-track-label="hero" className="mq-ghost-btn px-5 sm:px-8 py-3.5">{t.ctaSecondary}</Link>
                <Link href="/demo" data-track-event="landing_demo" data-track-label="hero" className="mq-ghost-btn px-5 sm:px-8 py-3.5">{t.ctaDemo}</Link>
              </div>
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs text-slate-400 mb-8">
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat1a}</strong> {t.stat1b}</span>
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat2a}</strong> {t.stat2b}</span>
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat3a}</strong> {t.stat3b}</span>
                <span><strong className="mq-numeral text-slate-200 font-semibold">{t.stat4a}</strong> {t.stat4b}</span>
              </div>
              <p className="text-xs text-slate-500 mb-3">{t.previewLabel} · {t.previewTitle}</p>
              <div className="flex flex-wrap gap-2">
                <div className="mq-chip"><span>{zhMode ? "经验开放性" : "Openness"}</span><span className="mq-numeral text-indigo-400">72%</span></div>
                <div className="mq-chip"><span>{zhMode ? "宜人性" : "Agreeableness"}</span><span className="mq-numeral text-indigo-400">80%</span></div>
                <div className="mq-chip"><span>{zhMode ? "外向性" : "Extraversion"}</span><span className="mq-numeral text-indigo-400">48%</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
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

        <section className="border-y border-navy-800/60 bg-navy-900/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
              <h2 className="text-2xl md:text-3xl font-bold">{t.reportTitle}</h2>
            </div>
            <p className="text-sm text-slate-400 mb-12">{t.reportSub}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mq-stagger">
              {reportFeatures.map(f => (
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
            <h2 className="text-2xl md:text-3xl font-bold">{t.trustTitle}</h2>
          </div>
          <p className="text-sm text-slate-400 mb-12">{t.trustSub}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mq-stagger">
            {trustPoints.map(tp => (
              <div key={tp.title} className="mq-surface mq-surface-hover p-6 rounded-xl">
                <h3 className="text-sm font-semibold text-teal-400 mb-2 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" />{tp.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tp.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <PlatformEvidenceBand />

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
      <LandingFooter variant="authority" />
    </div>
  );
}

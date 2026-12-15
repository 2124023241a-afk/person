"use client";

import Link from "next/link";
import AppHeader from "@/components/app-header";
import SampleRadar from "@/components/sample-radar";
import LandingFooter from "@/components/landing/landing-footer";
import PlatformEvidenceBand from "@/components/landing/platform-evidence-band";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
    <div className="min-h-screen bg-[var(--mq-bg)] text-[var(--mq-text)]">
      <AppHeader />
      <main>
        <section data-landing-hero className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="animate-fade-up">
            <h1 className="mq-display max-w-3xl text-4xl leading-[1.1] text-[var(--mq-text)] sm:text-6xl">
              {t.heroTitleA} <span className="whitespace-nowrap text-[var(--mq-primary)]">{t.heroTitleB}</span> {t.heroTitleC}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--mq-muted)] sm:text-lg">{t.heroSub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/register" data-track-event="landing_start_free" data-track-label="hero" className="mq-primary-btn px-6">{t.ctaPrimary}</Link>
              <Link href="/report/preview" data-track-event="landing_sample_report" data-track-label="hero" className="mq-ghost-btn px-6">{t.ctaSecondary}</Link>
              <Link href="/demo" data-track-event="landing_demo" data-track-label="hero" className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-[var(--mq-muted)] hover:text-[var(--mq-text)]">
                {t.ctaDemo}<ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--mq-border)] pt-6 sm:grid-cols-4">
              {[
                [t.stat1a, t.stat1b],
                [t.stat2a, t.stat2b],
                [t.stat3a, t.stat3b],
                [t.stat4a, t.stat4b],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="mq-numeral text-lg font-semibold text-[var(--mq-text)]">{value}</dt>
                  <dd className="mt-1 text-xs leading-5 text-[var(--mq-muted)]">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <article data-landing-report-preview className="mq-surface overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--mq-border)] px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-[var(--mq-text)]">{t.previewTitle}</p>
                <p className="mt-0.5 text-xs text-[var(--mq-muted)]">{t.previewLabel}</p>
              </div>
              <span className="rounded border border-[var(--mq-border)] px-2 py-1 text-xs text-[var(--mq-muted)]">
                {zhMode ? "示例" : "Sample"}
              </span>
            </div>
            <div className="grid gap-5 p-5 sm:grid-cols-[minmax(0,1fr)_170px] sm:items-center">
              <div>
                <div className="flex items-end justify-between border-b border-[var(--mq-border)] pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase text-[var(--mq-muted)]">{zhMode ? "综合画像" : "Profile score"}</p>
                    <p className="mt-1 text-4xl font-semibold text-[var(--mq-text)]">72</p>
                  </div>
                  <p className="max-w-24 text-right text-xs leading-5 text-[var(--mq-muted)]">{zhMode ? "高于平台中位数" : "Above platform median"}</p>
                </div>
                <div className="mt-4 space-y-4">
                  {[
                    [zhMode ? "经验开放性" : "Openness", 72],
                    [zhMode ? "宜人性" : "Agreeableness", 80],
                    [zhMode ? "外向性" : "Extraversion", 48],
                  ].map(([label, value]) => (
                    <div key={String(label)}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[var(--mq-text)]">{label}</span>
                        <span className="mq-numeral text-[var(--mq-muted)]">{value}%</span>
                      </div>
                      <div className="mt-2 h-1.5 rounded-sm bg-[var(--mq-surface-muted)]">
                        <div className="h-full rounded-sm bg-[var(--mq-primary)]" style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center border-t border-[var(--mq-border)] pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <SampleRadar data={sampleRadarData} lang={lang} size={220} />
              </div>
            </div>
            <div className="border-t border-[var(--mq-border)] bg-[var(--mq-surface-muted)] px-5 py-3 text-xs leading-5 text-[var(--mq-muted)]">
              {t.badge}
            </div>
          </article>
        </section>

        <section className="border-y border-[var(--mq-border)] bg-[var(--mq-bg-elevated)]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
              <div>
                <h2 className="mq-display text-3xl leading-tight sm:text-4xl">{t.matrixTitle}</h2>
                <p className="mt-4 text-sm leading-7 text-[var(--mq-muted)]">{t.matrixSub}</p>
              </div>
              <div className="border-t border-[var(--mq-border)]">
                {assessments.map((a, index) => (
                  <Link key={a.key} href={a.href} className="group grid gap-3 border-b border-[var(--mq-border)] py-5 transition-colors hover:bg-[var(--mq-surface-muted)] sm:grid-cols-[42px_100px_minmax(0,1fr)_auto] sm:items-start sm:px-3">
                    <span className="mq-numeral text-sm text-[var(--mq-muted)]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="w-fit rounded border border-[var(--mq-border)] px-2 py-1 text-xs font-medium text-[var(--mq-muted)]">{a.tag}</span>
                    <span>
                      <span className="block text-base font-semibold text-[var(--mq-text)]">{a.title}</span>
                      <span className="mt-1.5 block max-w-2xl text-sm leading-6 text-[var(--mq-muted)]">{a.desc}</span>
                    </span>
                    <span className="flex items-center gap-2 text-xs text-[var(--mq-muted)]">
                      {a.time}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <h2 className="mq-display text-3xl leading-tight sm:text-4xl">{t.reportTitle}</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[var(--mq-muted)]">{t.reportSub}</p>
              <Link href="/report/preview" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--mq-primary)] hover:underline">
                {t.ctaSecondary}<ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="border-t border-[var(--mq-border)]">
              {reportFeatures.map((f, index) => (
                <div key={f.title} className="grid grid-cols-[42px_minmax(0,1fr)] gap-3 border-b border-[var(--mq-border)] py-5">
                  <span className="mq-numeral text-sm text-[var(--mq-muted)]">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-base font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[var(--mq-muted)]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--mq-border)] bg-[var(--mq-bg-elevated)]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="mq-display text-3xl leading-tight sm:text-4xl">{t.trustTitle}</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--mq-muted)]">{t.trustSub}</p>
            </div>
            <div className="mt-10 grid gap-0 border-y border-[var(--mq-border)] md:grid-cols-3">
              {trustPoints.map((tp, index) => (
                <article key={tp.title} className="border-b border-[var(--mq-border)] py-6 last:border-b-0 md:border-b-0 md:border-r md:px-6 md:py-7 md:last:border-r-0">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[var(--mq-primary)]" />
                    <span className="mq-numeral text-xs text-[var(--mq-muted)]">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{tp.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--mq-muted)]">{tp.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PlatformEvidenceBand />

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="border-y border-[var(--mq-border)] py-10 sm:py-12">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="mq-display text-3xl leading-tight sm:text-4xl">{t.finalTitle}</h2>
                <p className="mt-3 text-sm text-[var(--mq-muted)]">{t.finalSub}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/register" className="mq-primary-btn px-6">{t.ctaPrimary}</Link>
                <Link href="/report/preview" className="mq-ghost-btn px-6">{t.ctaSecondary}</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter variant="authority" />
    </div>
  );
}

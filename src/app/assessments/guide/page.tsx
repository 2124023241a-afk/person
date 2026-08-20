import type { Metadata } from "next";
import Link from "next/link";
import {
  ASSESSMENT_GROUPS,
  ASSESSMENT_INFO_EN,
} from "@/lib/assessment-catalog";
import { ArrowRight, Brain, Compass, FlaskConical, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Assessment Guide - What Each MindQuest Test Measures",
  description: "Browse every MindQuest assessment: framework, item construction, scoring, validity, limitations, and references.",
  alternates: { canonical: "/assessments/guide" },
  openGraph: {
    title: "MindQuest Assessment Guide",
    description: "Six core assessments, an objective lab, self profiles, and fun tests - explained with methodology.",
  },
};

const groupMeta: Record<string, { title: string; icon: React.ReactNode; accent: string }> = {
  core: { title: "Core Assessments", icon: <Compass className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/15" },
  lab: { title: "Objective Lab", icon: <FlaskConical className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/15" },
  profile: { title: "Self Profiles", icon: <Brain className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/15" },
  fun: { title: "Fun Tests", icon: <Sparkles className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/15" },
};

export default function AssessmentGuidePage() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <header className="sticky top-0 z-10 bg-navy-950/85 backdrop-blur-md border-b border-navy-800/60">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">MQ</div>
            <span className="text-sm font-medium text-slate-300">MindQuest</span>
          </Link>
          <Link href="/register" className="mq-primary-btn px-3 py-1.5">Start Free</Link>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="max-w-3xl mb-10">
          <h1 className="text-3xl font-bold mb-3">MindQuest Assessment Guide</h1>
          <p className="text-sm text-slate-400 leading-relaxed">Every test below publishes what it measures, how it is built, how it is scored, its validity, and its limitations.</p>
        </div>
        {Object.entries(ASSESSMENT_GROUPS).map(([group, slugs]) => {
          const meta = groupMeta[group];
          return (
            <section key={group} className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <span className={"w-8 h-8 rounded-lg flex items-center justify-center " + meta.accent}>{meta.icon}</span>
                <h2 className="text-lg font-semibold">{meta.title}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {slugs.map((slug) => {
                  const info = ASSESSMENT_INFO_EN[slug];
                  if (!info) return null;
                  return (
                    <Link key={slug} href={`/assessments/${slug}`} className="mq-surface rounded-xl p-5 mq-surface-hover">
                      <h3 className="text-sm font-semibold mb-1">{info.name}</h3>
                      <p className="text-xs text-slate-500 mb-2">{info.subtitle}</p>
                      <p className="text-[11px] text-slate-400 leading-relaxed mb-3 line-clamp-2">{info.framework}</p>
                      <span className="inline-flex items-center gap-1 text-[10px] text-indigo-400">Read the guide<ArrowRight className="w-3 h-3" /></span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
        <section className="rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-base font-semibold mb-1">Not sure where to start?</h2>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xl">Start with the Big Five personality assessment, then follow the recommended path to a complete profile.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/assessment/big-five" className="mq-primary-btn px-4 py-2 text-xs">Take Big Five<ArrowRight className="w-3.5 h-3.5" /></Link>
              <Link href="/report/preview" className="mq-ghost-btn px-4 py-2 text-xs">See a sample report</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

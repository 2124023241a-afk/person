"use client";

import Link from "next/link";
import { LangToggle, useI18n, useLang } from "@/lib/i18n";
import ThemeToggle from "@/components/theme-toggle";
import type { JobFitReport } from "@/lib/job-fit";
import { JOB_ROLE_JA } from "@/lib/job-fit-ja";
import { Briefcase, Building2, CheckCircle2, Sparkles, Target, TrendingUp, UserRound } from "lucide-react";

const zh = {
  badge: "候选人人才档案",
  sharedOn: "分享时间",
  summary: "能力摘要",
  topRole: "最佳岗位匹配",
  fit: "匹配度",
  strengths: "核心优势",
  directions: "成长方向",
  disclaimerTitle: "关于这份档案",
  disclaimer: "本档案由 MindQuest 六项测评结果自动生成，用于招聘与职业参考，不构成临床诊断或唯一用人结论。",
  cta: "在 MindQuest 了解自己的优势",
};

const en: typeof zh = {
  badge: "Candidate Talent Profile",
  sharedOn: "Shared on",
  summary: "Capability Summary",
  topRole: "Best Role Match",
  fit: "Fit",
  strengths: "Signature Strengths",
  directions: "Growth Directions",
  disclaimerTitle: "About this profile",
  disclaimer: "This profile is generated automatically from MindQuest's six assessments. It supports hiring and career reference and is not a clinical diagnosis or a sole hiring verdict.",
  cta: "Discover your strengths on MindQuest",
};

export default function ShareProfileView({ name, sharedAt, report }: { name: string; sharedAt: string; report: JobFitReport }) {
  const t = useI18n(zh, en);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const top = report.topRole;
  const sharedDate = new Date(sharedAt).toLocaleDateString(jaMode ? "ja-JP" : zhMode ? "zh-CN" : "en-US", { year: "numeric", month: "short", day: "numeric" });

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <header className="sticky top-0 z-10 bg-navy-950/85 backdrop-blur-md border-b border-navy-800/60">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">MQ</div>
            <span className="text-sm font-medium text-slate-300">MindQuest</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <LangToggle />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 animate-fade-in">
        <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">{t.badge}</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">{name}</h1>
              <p className="text-xs text-slate-500">{t.sharedOn}: {sharedDate}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-500 mb-1">{t.summary}</p>
              <p className="text-sm text-slate-300 max-w-md leading-relaxed">{jaMode ? report.enterpriseSummaryJa : zhMode ? report.enterpriseSummaryZh : report.enterpriseSummaryEn}</p>
            </div>
          </div>
        </section>

        {top && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            <div className="bg-navy-900/80 border border-indigo-500/25 rounded-xl p-6 lg:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold">{t.topRole}</h2>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-xl font-bold">{jaMode ? (JOB_ROLE_JA[top.role.key]?.nameJa || top.role.nameEn) : top.role.nameEn}{!jaMode && <span className="text-slate-500 text-sm font-medium ml-2">/ {top.role.nameZh}</span>}</p>
                  <p className="text-xs text-slate-400 mt-1">{jaMode ? (JOB_ROLE_JA[top.role.key]?.taglineJa || top.role.taglineEn) : `${top.role.taglineEn} · ${top.role.taglineZh}`}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-indigo-400">{top.fitScore}<span className="text-sm text-slate-500 font-medium">%</span></p>
                  <p className="text-[10px] text-slate-500">{t.fit}</p>
                </div>
              </div>
              <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: top.fitScore + "%" }} />
              </div>
            </div>
            <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <h2 className="text-sm font-semibold">{t.strengths}</h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {top.strengths.map((s) => (
                  <span key={s.key} className="text-[10px] px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{jaMode ? s.labelJa : zhMode ? s.labelZh : s.labelEn}</span>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold">{jaMode ? "役割適合" : zhMode ? "岗位匹配" : "Role Fit"}</h2>
          </div>
          <div className="space-y-4">
            {report.roles.slice(0, 6).map((r, i) => (
              <div key={r.role.key} className="flex items-center gap-4">
                <span className="w-5 text-xs text-slate-500 font-medium text-right shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <p className="text-xs font-medium truncate">{jaMode ? (JOB_ROLE_JA[r.role.key]?.nameJa || r.role.nameEn) : r.role.nameEn}{!jaMode && <span className="text-slate-500 ml-1.5">/ {r.role.nameZh}</span>}</p>
                    <span className="text-xs font-semibold text-indigo-400">{r.fitScore}%</span>
                  </div>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500/80 rounded-full" style={{ width: r.fitScore + "%" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {report.directionsEn.length > 0 && (
          <section className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.directions}</h2>
            </div>
            <ul className="space-y-2">
              {(jaMode ? report.directionsJa : zhMode ? report.directionsZh : report.directionsEn).slice(0, 3).map((d, i) => (
                <li key={i} className="text-xs text-slate-400 leading-relaxed flex gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />{d}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="p-5 rounded-xl border border-navy-800/50 bg-navy-900/50 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <UserRound className="w-4 h-4 text-slate-500" />
            <h3 className="text-xs font-semibold text-slate-400">{t.disclaimerTitle}</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{t.disclaimer}</p>
        </section>

        <div className="text-center pb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">{t.cta}</Link>
        </div>
      </main>
    </div>
  );
}

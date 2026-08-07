"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import TalentShareCard from "@/components/talent-share-card";
import { useI18n, useLang } from "@/lib/i18n";
import type { CourseRecommendation } from "@/lib/courses";
import { TRAIT_LABELS } from "@/lib/job-fit";
import { JOB_ROLE_JA, TRAIT_LABELS_JA } from "@/lib/job-fit-ja";
import { COURSE_TITLE_JA, COURSE_META_JA } from "@/lib/courses-ja";
import type { JobFitReport, RoleFit } from "@/lib/job-fit";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Copy,
  Printer,
  RefreshCw,
  Share2,
  Target,
  TrendingUp,
} from "lucide-react";

const zh = {
  back: "返回",
  title: "人才档案",
  subtitle: "把六项测评结果转成岗位匹配、能力优势和职业发展方向。",
  completeBadge: "六项测评已整合",
  partialBadge: "已完成 {n}/6",
  emptyBadge: "暂无测评数据",
  emptyTitle: "先完成测评，才能生成人才档案",
  emptyDesc: "至少完成一项测评后，这里会给出岗位匹配与职业发展方向。",
  takeAssessment: "去完成测评",
  topRole: "最佳岗位匹配",
  fit: "匹配度",
  coverage: "数据覆盖",
  coverageNote: "完成更多测评后匹配会更准确",
  strengthsShort: "优点",
  gapsShort: "待提升",
  overviewTitle: "能力速览",
  overviewDesc: "综合最近测评结果，快速看到你的核心优势与成长空间。",
  strengths: "核心优势",
  gaps: "成长空间",
  directions: "发展方向",
  gapPlanTitle: "为最佳岗位补差距",
  gapPlanDesc: "按岗位要求补上关键能力，差距越小，匹配越稳。",
  gapCourse: "推荐课程",
  gapNone: "该维度暂无直接课程，先完成对应测评或从通用课程开始。",
  compareTitle: "岗位对比",
  compareDesc: "对比前两个最匹配的岗位，选择更值得投入的方向。",
  compareFit: "匹配度",
  compareStrengths: "优势",
  compareGaps: "差距",
  roleRanking: "岗位匹配排行",
  coursesTitle: "推荐课程",
  coursesDesc: "根据你的岗位匹配与成长空间挑选，直接开始学习。",
  courseFor: "为什么推荐",
  courseLevel: "难度",
  courseDuration: "时长",
  courseProvider: "提供方",
  courseTraits: "关联能力",
  shareTitle: "分享给企业",
  shareDesc: "生成一个只读链接，企业可以看到你的能力画像与岗位匹配，不暴露邮箱和原始分数。",
  createShare: "生成分享链接",
  regenShare: "重新生成链接",
  copyLink: "复制链接",
  copied: "已复制",
  revoke: "撤销分享",
  shareActive: "分享链接已开启",
  shareInactive: "尚未生成分享链接",
  expires: "链接有效期 90 天",
  print: "打印 / 保存 PDF",
  printDesc: "也可以直接打印本页作为个人能力摘要。",
  methodology: "使用说明",
  methodologyDesc: "岗位匹配基于最近一次测评结果的加权模型，用于职业探索与招聘参考，不构成临床诊断或唯一职业建议。",
  loadError: "无法加载人才档案",
  retry: "重试",
};

const en: typeof zh = {
  back: "Back",
  title: "Talent Profile",
  subtitle: "Turn your six assessment results into role fit, capability strengths, and career directions.",
  completeBadge: "All 6 assessments integrated",
  partialBadge: "{n}/6 completed",
  emptyBadge: "No assessment data yet",
  emptyTitle: "Complete an assessment to generate your talent profile",
  emptyDesc: "After at least one assessment, role fit and career directions will appear here.",
  takeAssessment: "Take an assessment",
  topRole: "Best Role Match",
  fit: "Match",
  coverage: "Coverage",
  coverageNote: "Complete more assessments for a more accurate match",
  strengthsShort: "Strengths",
  gapsShort: "To Develop",
  overviewTitle: "Strengths & Growth at a Glance",
  overviewDesc: "A quick view of your signature strengths and growth areas from your latest results.",
  strengths: "Signature Strengths",
  gaps: "Growth Areas",
  directions: "Directions",
  gapPlanTitle: "Close the Gap for Your Best Match",
  gapPlanDesc: "Close the capabilities the role needs most - the smaller the gap, the stronger the fit.",
  gapCourse: "Recommended Course",
  gapNone: "No direct course for this dimension yet; start with a general course or complete the related assessment.",
  compareTitle: "Role Comparison",
  compareDesc: "Compare your top two matches to choose the direction worth investing in.",
  compareFit: "Fit",
  compareStrengths: "Strengths",
  compareGaps: "Gaps",
  roleRanking: "Role Fit Ranking",
  coursesTitle: "Recommended Courses",
  coursesDesc: "Selected from your role fit and growth areas - start learning directly.",
  courseFor: "Why",
  courseLevel: "Level",
  courseDuration: "Duration",
  courseProvider: "Provider",
  courseTraits: "Related traits",
  shareTitle: "Share with Employers",
  shareDesc: "Generate a read-only link so employers can see your capability profile and role fit without your email or raw scores.",
  createShare: "Create share link",
  regenShare: "Regenerate link",
  copyLink: "Copy link",
  copied: "Copied",
  revoke: "Revoke",
  shareActive: "Share link active",
  shareInactive: "No share link yet",
  expires: "Link expires after 90 days",
  print: "Print / Save PDF",
  printDesc: "You can also print this page as a personal capability summary.",
  methodology: "How to use this report",
  methodologyDesc: "Role fit is a weighted model built from your latest assessment results. It supports career exploration and hiring reference, not clinical diagnosis or a single career verdict.",
  loadError: "Unable to load your talent profile",
  retry: "Retry",
};

function Skeleton() {
  return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" /><main className="max-w-5xl mx-auto px-6 py-8"><div className="animate-pulse space-y-4"><div className="h-8 w-56 bg-navy-850/60 rounded-lg" /><div className="h-4 w-80 bg-navy-850/60 rounded-lg" /><div className="h-44 bg-navy-850/60 rounded-xl" /><div className="h-72 bg-navy-850/60 rounded-xl" /></div></main></div>;
}

export default function TalentReportPage() {
  const t = useI18n(zh, en);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const [report, setReport] = useState<(JobFitReport & { courses: CourseRecommendation[] }) | null>(null);
  const [share, setShare] = useState<{ url: string; createdAt: string; expiresAt: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  function load() {
    Promise.all([
      fetch("/api/report/job-fit").then((r) => (r.ok ? r.json() : Promise.reject())),
      fetch("/api/share").then((r) => (r.ok ? r.json() : Promise.reject())),
    ])
      .then(([jobReport, shareData]) => {
        setReport(jobReport);
        setShare(shareData.share || null);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }

  useEffect(() => {
    load();
  }, []);

  async function createShare() {
    setBusy(true);
    try {
      const res = await fetch("/api/share", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setShare(data.share);
      }
    } finally {
      setBusy(false);
    }
  }

  async function revokeShare() {
    setBusy(true);
    try {
      const res = await fetch("/api/share", { method: "DELETE" });
      if (res.ok) setShare(null);
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    if (!share) return;
    await navigator.clipboard.writeText(window.location.origin + share.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  if (loading) return <Skeleton />;

  if (error || !report) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  if (report.readiness === "empty") {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <main className="max-w-3xl mx-auto px-6 py-20 text-center animate-fade-in">
          <div className="w-14 h-14 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center mx-auto mb-5"><Briefcase className="w-7 h-7" /></div>
          <h1 className="text-2xl font-semibold mb-2">{t.emptyTitle}</h1>
          <p className="text-sm text-slate-400 mb-6">{t.emptyDesc}</p>
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-400 transition-colors">
            {t.takeAssessment}<ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </main>
      </div>
    );
  }

  const top = report.topRole as RoleFit;
  const fitColor = (score: number) => score >= 75 ? "text-emerald-400" : score >= 55 ? "text-amber-400" : "text-slate-400";
  const barColor = (score: number) => score >= 75 ? "bg-emerald-500" : score >= 55 ? "bg-amber-500" : "bg-slate-600";

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-6 py-8 animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center"><Briefcase className="w-4 h-4" /></div>
              <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
            </div>
            <p className="text-sm text-slate-400">{t.subtitle}</p>
          </div>
          <span className={"text-[10px] px-3 py-1.5 rounded-full border font-medium " + (report.readiness === "complete" ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" : "text-amber-400 border-amber-500/20 bg-amber-500/10")}>
            {report.readiness === "complete" ? t.completeBadge : t.partialBadge.replace("{n}", String(report.completion))}
          </span>
        </div>

        {report.readiness === "partial" && (
          <p className="text-xs text-amber-400/80 mb-6">{t.coverageNote}</p>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-navy-900/80 border border-emerald-500/20 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.strengthsShort}</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {report.profileStrengths.length > 0 ? report.profileStrengths.map((s) => (
                <span key={s.key} className="text-[10px] px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {jaMode ? (s.labelJa || s.labelEn) : zhMode ? s.labelZh : s.labelEn}<span className="text-emerald-500/60 ml-1">{s.score}</span>
                </span>
              )) : <span className="text-xs text-slate-500">{t.coverageNote}</span>}
            </div>
          </div>
          <div className="bg-navy-900/80 border border-amber-500/20 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-semibold">{t.gapsShort}</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {report.profileGaps.length > 0 ? report.profileGaps.map((g) => (
                <span key={g.key} className="text-[10px] px-2 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {jaMode ? (g.labelJa || g.labelEn) : zhMode ? g.labelZh : g.labelEn}<span className="text-amber-500/60 ml-1">{g.score}</span>
                </span>
              )) : <span className="text-xs text-slate-500">{t.coverageNote}</span>}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-navy-900/80 border border-indigo-500/25 rounded-xl p-6 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-semibold">{t.topRole}</h2>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xl font-bold mb-1">{jaMode ? (JOB_ROLE_JA[top.role.key]?.nameJa || top.role.nameEn) : top.role.nameEn}{!jaMode && <span className="text-slate-500 text-sm font-medium ml-2">/ {top.role.nameZh}</span>}</p>
                <p className="text-xs text-slate-400">{jaMode ? (JOB_ROLE_JA[top.role.key]?.taglineJa || top.role.taglineEn) : `${top.role.taglineEn} · ${top.role.taglineZh}`}</p>
              </div>
              <div className="text-right">
                <p className={"text-3xl font-bold " + fitColor(top.fitScore)}>{top.fitScore}<span className="text-sm text-slate-500 font-medium">%</span></p>
                <p className="text-[10px] text-slate-500">{t.fit}</p>
              </div>
            </div>
            <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden mb-5">
              <div className={"h-full rounded-full transition-all duration-700 " + barColor(top.fitScore)} style={{ width: top.fitScore + "%" }} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">{t.strengths}</p>
                <div className="flex flex-wrap gap-1.5">
                  {top.strengths.map((s) => (
                    <span key={s.key} className="text-[10px] px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{jaMode ? (s.labelJa || s.labelEn) : zhMode ? s.labelZh : s.labelEn}</span>
                  ))}
                </div>
              </div>
              {top.gaps.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">{t.gaps}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {top.gaps.map((g) => (
                      <span key={g.key} className="text-[10px] px-2 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">{jaMode ? (g.labelJa || g.labelEn) : zhMode ? g.labelZh : g.labelEn}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mq-surface rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-semibold">{t.directions}</h2>
            </div>
            <ul className="space-y-3">
              {((jaMode ? report.directionsJa : zhMode ? report.directionsZh : report.directionsEn) || []).map((d, i) => (
                <li key={i} className="text-xs text-slate-400 leading-relaxed">{i + 1}. {d}</li>
              ))}
            </ul>
          </div>
        </section>

        {top.gaps.length > 0 && (
          <section className="rounded-xl border border-amber-500/20 bg-navy-900/80 p-6 mb-8">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-semibold">{t.gapPlanTitle}</h2>
            </div>
            <p className="text-xs text-slate-500 mb-5">{t.gapPlanDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {top.gaps.slice(0, 3).map((g) => {
                const courses = report.courses.filter((c) => c.traitKeys.includes(g.key) || c.roleKeys.includes(top.role.key)).slice(0, 1);
                return (
                  <div key={g.key} className="rounded-xl border border-navy-800/50 bg-navy-950/50 p-4">
                    <p className="text-xs font-semibold text-amber-400 mb-1">{jaMode ? (TRAIT_LABELS_JA[g.key] || g.labelJa || g.labelEn) : zhMode ? g.labelZh : g.labelEn}</p>
                    <p className="text-[10px] text-slate-500 mb-3">{t.gapCourse}</p>
                    {courses.length > 0 ? courses.map((c) => (
                      <p key={c.id} className="text-xs text-slate-300 leading-relaxed">{jaMode ? (COURSE_TITLE_JA[c.id] || c.titleEn) : zhMode ? c.titleZh : c.titleEn}</p>
                    )) : <p className="text-[10px] text-slate-600 leading-relaxed">{t.gapNone}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {report.roles[1] && (
          <section className="rounded-xl mq-surface p-6 mb-8">
            <div className="flex items-center gap-2 mb-1">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.compareTitle}</h2>
            </div>
            <p className="text-xs text-slate-500 mb-5">{t.compareDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[report.roles[0], report.roles[1]].map((r, i) => (
                <div key={r.role.key} className={"rounded-xl border p-5 " + (i === 0 ? "border-emerald-500/25 bg-emerald-500/5" : "border-indigo-500/25 bg-indigo-500/5")}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-semibold">{jaMode ? (JOB_ROLE_JA[r.role.key]?.nameJa || r.role.nameEn) : r.role.nameEn}{!jaMode && <span className="text-slate-500 text-xs ml-1.5">{r.role.nameZh}</span>}</p>
                    <span className={"text-xs font-mono " + fitColor(r.fitScore)}>{r.fitScore}%</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mb-3">{t.compareFit}</p>
                  <p className="text-[10px] text-emerald-400 mb-1">{t.compareStrengths}</p>
                  <p className="text-xs text-slate-300 mb-3">{r.strengths.slice(0, 3).map((s) => jaMode ? (s.labelJa || s.labelEn) : zhMode ? s.labelZh : s.labelEn).join(" · ")}</p>
                  <p className="text-[10px] text-amber-400 mb-1">{t.compareGaps}</p>
                  <p className="text-xs text-slate-400">{r.gaps.length > 0 ? r.gaps.slice(0, 3).map((g) => jaMode ? (g.labelJa || g.labelEn) : zhMode ? g.labelZh : g.labelEn).join(" · ") : "—"}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mq-surface rounded-xl p-6 mb-8">
          <h2 className="text-sm font-semibold mb-5">{t.roleRanking}</h2>
          <div className="space-y-4">
            {report.roles.map((r, i) => (
              <Link key={r.role.key} href={`/report/talent/${r.role.key}`} className="flex items-center gap-4 group">
                <span className="w-5 text-xs text-slate-500 font-medium text-right shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <p className="text-xs font-medium truncate group-hover:text-indigo-300 transition-colors">{jaMode ? (JOB_ROLE_JA[r.role.key]?.nameJa || r.role.nameEn) : r.role.nameEn}{!jaMode && <span className="text-slate-500 ml-1.5">/ {r.role.nameZh}</span>}</p>
                    <span className={"text-xs font-semibold " + fitColor(r.fitScore)}>{r.fitScore}%</span>
                  </div>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                    <div className={"h-full rounded-full transition-all duration-700 " + barColor(r.fitScore)} style={{ width: r.fitScore + "%" }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="text-sm font-semibold mb-1">{t.coursesTitle}</h2>
              <p className="text-xs text-slate-500">{t.coursesDesc}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {report.courses.map((c) => (
              <div key={c.id} className="mq-surface rounded-xl p-5 hover:border-navy-700/50 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-sm font-semibold">{jaMode ? (COURSE_TITLE_JA[c.id] || c.titleEn) : zhMode ? c.titleZh : c.titleEn}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 whitespace-nowrap shrink-0">{jaMode ? (COURSE_META_JA[c.id]?.providerJa || c.providerEn) : zhMode ? c.providerZh : c.providerEn}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">{jaMode ? (COURSE_META_JA[c.id]?.whyJa || c.whyEn) : zhMode ? c.whyZh : c.whyEn}</p>
                <div className="flex flex-wrap gap-3 text-[10px] text-slate-500">
                  <span>{t.courseLevel}: {jaMode ? (COURSE_META_JA[c.id]?.levelJa || c.levelEn) : zhMode ? c.levelZh : c.levelEn}</span>
                  <span>{t.courseDuration}: {jaMode ? (COURSE_META_JA[c.id]?.durationJa || c.durationEn) : zhMode ? c.durationZh : c.durationEn}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {c.traitKeys.slice(0, 3).map((k) => (
                    <span key={k} className="text-[10px] px-2 py-1 rounded-md bg-navy-850/70 text-slate-400 border border-navy-700/60">
                      {jaMode ? (TRAIT_LABELS_JA[k] || k) : zhMode ? (TRAIT_LABELS[k]?.zh || k) : (TRAIT_LABELS[k]?.en || k)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <TalentShareCard report={report} />

        <section className="mq-surface rounded-xl p-6 mb-8 no-print">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center"><Share2 className="w-4 h-4" /></div>
              <div>
                <h2 className="text-sm font-semibold">{t.shareTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.shareDesc}</p>
              </div>
            </div>
            <span className={"text-[10px] px-2 py-1 rounded-full border font-medium " + (share ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" : "text-slate-500 border-slate-700 bg-navy-850/50")}>
              {share ? t.shareActive : t.shareInactive}
            </span>
          </div>
          {share ? (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input readOnly value={window.location.origin + share.url} aria-label="Share link" className="flex-1 px-3 py-2.5 rounded-lg bg-navy-950 border border-slate-700 text-slate-200 text-xs focus:outline-none focus:border-pink-500 transition-colors" />
                <button onClick={copyLink} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition-colors">
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}{copied ? t.copied : t.copyLink}
                </button>
                <button onClick={() => { revokeShare(); }} disabled={busy} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-600 text-slate-300 text-xs font-semibold hover:bg-slate-700 disabled:opacity-50 transition-colors">{t.revoke}</button>
              </div>
              <p className="text-[10px] text-slate-600">{t.expires}</p>
            </div>
          ) : (
            <button onClick={createShare} disabled={busy} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-pink-500 text-white text-xs font-semibold hover:bg-pink-400 disabled:opacity-50 transition-colors">
              <Share2 className="w-3.5 h-3.5" />{t.createShare}
            </button>
          )}
          {share && (
            <button onClick={createShare} disabled={busy} className="mt-3 inline-flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-slate-300 transition-colors">
              <RefreshCw className="w-3 h-3" />{t.regenShare}
            </button>
          )}
        </section>

        <section className="flex items-start justify-between gap-4 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50 mb-8 no-print">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center"><Printer className="w-4 h-4" /></div>
            <div>
              <h2 className="text-sm font-semibold">{t.print}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.printDesc}</p>
            </div>
          </div>
          <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
        </section>

        <section className="p-5 rounded-xl border border-navy-800/50 bg-navy-900/50">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-slate-500" />
            <h3 className="text-xs font-semibold text-slate-400">{t.methodology}</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{t.methodologyDesc}</p>
        </section>
      </main>
    </div>
  );
}

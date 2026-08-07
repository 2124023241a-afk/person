"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import AppHeader from "@/components/app-header";
import { useI18n, useLang } from "@/lib/i18n";
import { COURSE_LIBRARY, CourseRecommendation } from "@/lib/courses";
import { CAREER_ROLES, JobFitReport, RoleFit } from "@/lib/job-fit";
import { JOB_ROLE_JA } from "@/lib/job-fit-ja";
import { getRolePath } from "@/lib/role-paths";
import { ROLE_PATHS_JA } from "@/lib/role-paths-ja";
import { COURSE_TITLE_JA, COURSE_META_JA } from "@/lib/courses-ja";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Compass,
  GraduationCap,
  Map,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type TalentData = JobFitReport & { courses: CourseRecommendation[] };

const zh = {
  back: "返回",
  talent: "人才档案",
  overviewTitle: "岗位概述",
  yourFit: "你的匹配度",
  noFitNote: "完成相关测评后，这里会显示你的匹配度与能力对照。",
  strengths: "核心优势",
  gaps: "成长空间",
  pathTitle: "0-6 个月成长路径",
  pathDesc: "三个阶段的行动路线：先打基础，再实践，最后拿出可展示的成果。",
  month: "阶段",
  actions: "行动清单",
  coursesTitle: "配套课程",
  coursesDesc: "与这个方向最相关的课程，加入成长页开始学习。",
  courseLevel: "难度",
  courseDuration: "时长",
  courseProvider: "提供方",
  startLearning: "去成长页学习",
  backToTalent: "返回人才档案",
  notFoundTitle: "没有找到这个岗位",
  notFoundDesc: "链接可能有误，或该岗位不在当前岗位库中。",
  loadError: "无法加载岗位详情",
  retry: "重试",
};

const en: typeof zh = {
  back: "Back",
  talent: "Talent Profile",
  overviewTitle: "Role Overview",
  yourFit: "Your Match",
  noFitNote: "Complete the related assessments and your match score and capability comparison will appear here.",
  strengths: "Signature Strengths",
  gaps: "Growth Areas",
  pathTitle: "0-6 Month Growth Path",
  pathDesc: "A three-stage route: build foundations, practice, then produce visible results.",
  month: "Stage",
  actions: "Action List",
  coursesTitle: "Related Courses",
  coursesDesc: "Courses most relevant to this direction. Add them on the growth page to start learning.",
  courseLevel: "Level",
  courseDuration: "Duration",
  courseProvider: "Provider",
  startLearning: "Start learning",
  backToTalent: "Back to Talent Profile",
  notFoundTitle: "Role not found",
  notFoundDesc: "The link may be wrong, or the role is not in the current role library.",
  loadError: "Unable to load the role detail page",
  retry: "Retry",
};

function Skeleton() {
  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/talent" />
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 bg-navy-850/60 rounded-lg" />
          <div className="h-4 w-80 bg-navy-850/60 rounded-lg" />
          <div className="h-44 bg-navy-850/60 rounded-xl" />
          <div className="h-72 bg-navy-850/60 rounded-xl" />
        </div>
      </main>
    </div>
  );
}

export default function RoleDetailPage() {
  const t = useI18n(zh, en);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === zh;
  const params = useParams<{ roleKey: string }>();
  const roleKey = params?.roleKey || "";
  const [data, setData] = useState<TalentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/report/job-fit")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, []);

  if (loading) return <Skeleton />;

  if (error || !data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/report/talent" backLabel={t.talent} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  const fit: RoleFit | undefined = data.roles.find((r) => r.role.key === roleKey);
  const roleMeta = CAREER_ROLES.find((r) => r.key === roleKey);
  const path = getRolePath(roleKey);
  const relatedCourses = COURSE_LIBRARY.filter((c) => c.roleKeys.includes(roleKey)).slice(0, 4);

  if (!roleMeta) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/report/talent" backLabel={t.talent} />
        <main className="max-w-3xl mx-auto px-6 py-20 text-center animate-fade-in">
          <div className="w-14 h-14 rounded-xl bg-navy-800 text-slate-500 flex items-center justify-center mx-auto mb-5"><Compass className="w-7 h-7" /></div>
          <h1 className="text-2xl font-semibold mb-2">{t.notFoundTitle}</h1>
          <p className="text-sm text-slate-400 mb-6">{t.notFoundDesc}</p>
          <Link href="/report/talent" className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-400 transition-colors">
            {t.backToTalent}<ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/report/talent" backLabel={t.talent} />
      <main className="max-w-4xl mx-auto px-6 py-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/report/talent" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />{t.backToTalent}
          </Link>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-navy-900/80 border border-indigo-500/25 rounded-xl p-6 lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-semibold">{t.overviewTitle}</h2>
            </div>
            <h1 className="text-2xl font-bold mb-1">{jaMode ? (JOB_ROLE_JA[roleKey]?.nameJa || roleMeta.nameEn) : roleMeta.nameEn}{!jaMode && <span className="text-slate-500 text-base font-medium ml-2">/ {roleMeta.nameZh}</span>}</h1>
            <p className="text-sm text-slate-400 mb-2">{jaMode ? (JOB_ROLE_JA[roleKey]?.taglineJa || roleMeta.taglineEn) : `${roleMeta.taglineEn} · ${roleMeta.taglineZh}`}</p>
            <p className="text-xs text-slate-500 leading-relaxed">{jaMode ? (JOB_ROLE_JA[roleKey]?.summaryJa || roleMeta.summaryEn) : zhMode ? roleMeta.summaryZh : roleMeta.summaryEn}</p>
          </div>

          <div className="mq-surface rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.yourFit}</h2>
            </div>
            {fit ? (
              <>
                <p className="text-3xl font-bold text-emerald-400 mb-3">{fit.fitScore}<span className="text-sm text-slate-500 font-medium">%</span></p>
                <div className="h-2.5 bg-navy-850/50 rounded-full overflow-hidden mb-5">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: fit.fitScore + "%" }} />
                </div>
                {fit.strengths.length > 0 && (
                  <div className="mb-4">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">{t.strengths}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {fit.strengths.map((s) => (
                        <span key={s.key} className="text-[10px] px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{jaMode ? (s.labelJa || s.labelEn) : zhMode ? s.labelZh : s.labelEn}</span>
                      ))}
                    </div>
                  </div>
                )}
                {fit.gaps.length > 0 && (
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">{t.gaps}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {fit.gaps.map((g) => (
                        <span key={g.key} className="text-[10px] px-2 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">{jaMode ? (g.labelJa || g.labelEn) : zhMode ? g.labelZh : g.labelEn}</span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className="text-xs text-slate-500 leading-relaxed">{t.noFitNote}</p>
            )}
          </div>
        </section>

        {path && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-1">
              <Map className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-semibold">{t.pathTitle}</h2>
            </div>
            <p className="text-xs text-slate-500 mb-5">{t.pathDesc}</p>
            <div className="space-y-4">
              {path.stages.map((s, i) => {
                const stageJa = ROLE_PATHS_JA[roleKey]?.[i];
                return (
                  <div key={i} className="mq-surface rounded-xl p-5">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <div>
                        <p className="text-sm font-semibold">{jaMode && stageJa ? stageJa.titleJa : zhMode ? s.titleZh : s.titleEn}</p>
                        <p className="text-[10px] text-slate-500 flex items-center gap-1"><CalendarDays className="w-3 h-3" />{jaMode && stageJa ? stageJa.monthJa : zhMode ? s.monthZh : s.monthEn}</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 mb-3">{jaMode && stageJa ? stageJa.focusJa : zhMode ? s.focusZh : s.focusEn}</p>
                    <div className="space-y-2">
                      {(jaMode && stageJa ? stageJa.actionsJa : zhMode ? s.actionsZh : s.actionsEn).map((a, j) => (
                        <p key={j} className="text-xs text-slate-400 flex gap-2 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />{a}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {relatedCourses.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-semibold">{t.coursesTitle}</h2>
            </div>
            <p className="text-xs text-slate-500 mb-5">{t.coursesDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedCourses.map((c) => (
                <div key={c.id} className="mq-surface rounded-xl p-5 hover:border-navy-700/50 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-sm font-semibold">{jaMode ? (COURSE_TITLE_JA[c.id] || c.titleEn) : zhMode ? c.titleZh : c.titleEn}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 whitespace-nowrap shrink-0">{jaMode ? (COURSE_META_JA[c.id]?.providerJa || c.providerEn) : zhMode ? c.providerZh : c.providerEn}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{jaMode ? (COURSE_META_JA[c.id]?.whyJa || c.whyEn) : zhMode ? c.whyZh : c.whyEn}</p>
                  <div className="flex flex-wrap gap-3 text-[10px] text-slate-500">
                    <span>{t.courseLevel}: {jaMode ? (COURSE_META_JA[c.id]?.levelJa || c.levelEn) : zhMode ? c.levelZh : c.levelEn}</span>
                    <span>{t.courseDuration}: {jaMode ? (COURSE_META_JA[c.id]?.durationJa || c.durationEn) : zhMode ? c.durationZh : c.durationEn}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="flex flex-wrap gap-3">
          <Link href="/growth" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-colors">
            <GraduationCap className="w-4 h-4" />{t.startLearning}<ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/report/talent" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-slate-600 text-slate-200 text-sm font-semibold hover:bg-slate-700 transition-colors">
            <Sparkles className="w-4 h-4" />{t.backToTalent}
          </Link>
        </div>
      </main>
    </div>
  );
}

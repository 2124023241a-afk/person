import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import { talentEn, talentZh } from "@/lib/talent-report-strings";
import type { CourseRecommendation } from "@/lib/courses";
import type { JobFitReport, RoleFit } from "@/lib/job-fit";
import { TRAIT_LABELS } from "@/lib/job-fit";
import { JOB_ROLE_JA, TRAIT_LABELS_JA } from "@/lib/job-fit-ja";
import { COURSE_TITLE_JA, COURSE_META_JA } from "@/lib/courses-ja";
import {
  Briefcase,
  Target,
  TrendingUp,
} from "lucide-react";

export default function TalentOverview({
  report,
}: {
  report: JobFitReport & { courses: CourseRecommendation[] };
}) {
  const t = useI18n(talentZh, talentEn);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === talentZh;
  const top = report.topRole as RoleFit;
  const fitColor = (score: number) => score >= 75 ? "text-emerald-400" : score >= 55 ? "text-amber-400" : "text-slate-400";
  const barColor = (score: number) => score >= 75 ? "bg-emerald-500" : score >= 55 ? "bg-amber-500" : "bg-slate-600";

  return (
    <>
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
    </>
  );
}

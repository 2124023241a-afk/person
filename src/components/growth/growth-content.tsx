import { type Dispatch, type SetStateAction } from "react";
import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import { growthEn, growthZh } from "@/lib/growth-strings";
import type { CourseStatus, PublicStory } from "@/lib/growth-types";
import type { CourseRecommendation } from "@/lib/courses";
import type { JobFitReport } from "@/lib/job-fit";
import { COURSE_TITLE_JA, COURSE_META_JA } from "@/lib/courses-ja";
import { TRAIT_LABELS_JA } from "@/lib/job-fit-ja";
import { TRAIT_LABELS } from "@/lib/job-fit";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flag,
  PenLine,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

export interface GrowthContentProps {
  job: JobFitReport & { courses: CourseRecommendation[] };
  progress: Record<string, CourseStatus>;
  lessonProgress: Record<string, { completed: number; total: number }>;
  completedAtMap: Record<string, string | null>;
  stories: PublicStory[];
  moderator: boolean;
  storyTitle: string;
  storyContent: string;
  storyTags: string;
  storyTitleEn: string;
  storyContentEn: string;
  storyTagsEn: string;
  storyMsg: string;
  reportedMsg: string;
  storyFormOpen: boolean;
  submitting: boolean;
  setStoryTitle: (value: string) => void;
  setStoryContent: (value: string) => void;
  setStoryTags: (value: string) => void;
  setStoryTitleEn: (value: string) => void;
  setStoryContentEn: (value: string) => void;
  setStoryTagsEn: (value: string) => void;
  setStoryFormOpen: Dispatch<SetStateAction<boolean>>;
  setStatus: (courseId: string, status: CourseStatus) => void;
  submitStory: () => void;
  reportStory: (id: string) => void;
}

export default function GrowthContent(props: GrowthContentProps) {
  const {
    job,
    progress,
    lessonProgress,
    completedAtMap,
    stories,
    moderator,
    storyTitle,
    storyContent,
    storyTags,
    storyTitleEn,
    storyContentEn,
    storyTagsEn,
    storyMsg,
    reportedMsg,
    storyFormOpen,
    submitting,
    setStoryTitle,
    setStoryContent,
    setStoryTags,
    setStoryTitleEn,
    setStoryContentEn,
    setStoryTagsEn,
    setStoryFormOpen,
    setStatus,
    submitStory,
    reportStory,
  } = props;
  const t = useI18n(growthZh, growthEn);
  const { lang } = useLang();
  const zhMode = t === growthZh;
  const courseStatus = (id: string): CourseStatus => progress[id] || "saved";

  return (
    <>
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <h2 className="text-sm font-semibold">{t.coursesTitle}</h2>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/growth/report" className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"><TrendingUp className="w-3 h-3" />{t.monthlyReport}</Link>
            <Link href="/growth/certificates" className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">{t.certificates}</Link>
            <Link href="/growth/courses" className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors">{t.allCourses}<ArrowRight className="w-3 h-3" /></Link>
          </div>
        </div>
        <p className="text-xs text-slate-500 mb-5">{t.coursesDesc}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {job.courses.map((c) => {
            const status = courseStatus(c.id);
            const completedAt = completedAtMap[c.id];
            return (
              <div key={c.id} className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5 hover:border-navy-700/50 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-sm font-semibold">{lang === "ja" ? (COURSE_TITLE_JA[c.id] || c.titleEn) : zhMode ? c.titleZh : c.titleEn}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 whitespace-nowrap shrink-0">{lang === "ja" ? (COURSE_META_JA[c.id]?.providerJa || c.providerEn) : zhMode ? c.providerZh : c.providerEn}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">{lang === "ja" ? (COURSE_META_JA[c.id]?.whyJa || c.whyEn) : zhMode ? c.whyZh : c.whyEn}</p>
                <div className="flex flex-wrap gap-3 text-[10px] text-slate-500 mb-4">
                  <span>{t.courseLevel}: {lang === "ja" ? (COURSE_META_JA[c.id]?.levelJa || c.levelEn) : zhMode ? c.levelZh : c.levelEn}</span>
                  <span>{t.courseDuration}: {lang === "ja" ? (COURSE_META_JA[c.id]?.durationJa || c.durationEn) : zhMode ? c.durationZh : c.durationEn}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {c.traitKeys.slice(0, 3).map((k) => (
                    <span key={k} className="text-[10px] px-2 py-1 rounded-md bg-navy-850/70 text-slate-400 border border-navy-700/60">{lang === "ja" ? (TRAIT_LABELS_JA[k] || k) : zhMode ? (TRAIT_LABELS[k]?.zh || k) : (TRAIT_LABELS[k]?.en || k)}</span>
                  ))}
                </div>
                {status === "done" && completedAt && (
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1 mb-4">
                    <CheckCircle2 className="w-3 h-3" />{t.completedOn} {new Date(completedAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")}
                  </p>
                )}
                {lessonProgress[c.id]?.total > 0 && (
                  <p className="text-[10px] text-slate-500 mb-2">{t.courseLessonCount.replace("{n}", String(lessonProgress[c.id]?.completed || 0)).replace("{total}", String(lessonProgress[c.id]?.total || 0))}</p>
                )}
                <Link href={`/growth/courses/${c.id}`} className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors mb-3">
                  {t.openCourse}<ArrowRight className="w-3 h-3" />
                </Link>
                <div className="flex gap-2">
                  {(["saved", "in-progress", "done"] as CourseStatus[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(c.id, s)}
                      className={
                        "text-[10px] px-3 py-1.5 rounded-lg border font-medium transition-colors " +
                        (status === s
                          ? s === "done" ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
                            : s === "in-progress" ? "text-amber-400 border-amber-500/30 bg-amber-500/10"
                            : "text-slate-300 border-indigo-500/30 bg-indigo-500/10"
                          : "text-slate-500 border-slate-700 hover:text-slate-300 hover:border-slate-600")
                      }
                    >
                      {s === "saved" ? t.save : s === "in-progress" ? t.learning : t.doneLabel}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-pink-400" />
            <h2 className="text-sm font-semibold">{t.storiesTitle}</h2>
            {moderator && (
              <Link href="/admin/stories" className="ml-auto inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors">
                <ShieldCheck className="w-3 h-3" />{t.adminLink}
              </Link>
            )}
          </div>
          <p className="text-xs text-slate-500 mb-5">{t.storiesDesc}</p>
          <div className="space-y-4">
            {stories.map((s) => (
              <article key={s.id} className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-sm font-semibold">{zhMode ? s.title : (s.titleEn || s.title)}</h3>
                  {s.isSample && <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 whitespace-nowrap">{t.sampleTag}</span>}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">{zhMode ? s.content : (s.contentEn || s.content)}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {(zhMode ? s.tags : (s.tagsEn || s.tags)).split(/[,，]/).filter(Boolean).map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-navy-850/70 text-slate-500 border border-navy-700/60">{tag.trim()}</span>
                  ))}
                  <span className="text-[10px] text-slate-600 ml-auto">{s.author} · {new Date(s.createdAt).toLocaleDateString(zhMode ? "zh-CN" : "en-US")}</span>
                  {!s.isSample && (
                    <button onClick={() => reportStory(s.id)} className="inline-flex items-center gap-1 text-[10px] text-slate-600 hover:text-red-400 transition-colors">
                      <Flag className="w-3 h-3" />{t.report}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
          {reportedMsg && <p className="text-[10px] text-slate-400 mt-3">{reportedMsg}</p>}
        </div>

        <div className="bg-navy-900/80 border border-navy-800/50 rounded-xl p-5 h-fit">
          <button onClick={() => setStoryFormOpen((v) => !v)} className="w-full flex items-center gap-2 mb-3 text-left">
            <PenLine className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-semibold">{t.storyFormTitle}</h2>
            <span className="ml-auto text-[10px] px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{storyFormOpen ? t.storyFormClose : t.storyFormOpen}</span>
          </button>
          {storyFormOpen && (
            <>
              <label className="block text-[10px] text-slate-500 mb-1">{t.storyTitleLabel}</label>
              <input value={storyTitle} onChange={(e) => setStoryTitle(e.target.value)} placeholder={t.storyTitlePlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
              <label className="block text-[10px] text-slate-500 mb-1">{t.storyTitleEnLabel}</label>
              <input value={storyTitleEn} onChange={(e) => setStoryTitleEn(e.target.value)} placeholder={t.storyTitleEnPlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
              <label className="block text-[10px] text-slate-500 mb-1">{t.storyContentLabel}</label>
              <textarea value={storyContent} onChange={(e) => setStoryContent(e.target.value)} rows={5} placeholder={t.storyContentPlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors resize-none" />
              <label className="block text-[10px] text-slate-500 mb-1">{t.storyContentEnLabel}</label>
              <textarea value={storyContentEn} onChange={(e) => setStoryContentEn(e.target.value)} rows={4} placeholder={t.storyContentEnPlaceholder} className="w-full px-3 py-2 mb-3 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors resize-none" />
              <label className="block text-[10px] text-slate-500 mb-1">{t.storyTagsLabel}</label>
              <input value={storyTags} onChange={(e) => setStoryTags(e.target.value)} placeholder={t.storyTagsPlaceholder} className="w-full px-3 py-2 mb-4 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
              <label className="block text-[10px] text-slate-500 mb-1">{t.storyTagsEnLabel}</label>
              <input value={storyTagsEn} onChange={(e) => setStoryTagsEn(e.target.value)} placeholder={t.storyTagsEnPlaceholder} className="w-full px-3 py-2 mb-4 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-cyan-500 transition-colors" />
              <button onClick={submitStory} disabled={submitting} className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 disabled:opacity-50 transition-colors">
                <Send className="w-3.5 h-3.5" />{t.submitStory}
              </button>
              {storyMsg && <p className="text-[10px] text-slate-400 mt-2">{storyMsg}</p>}
            </>
          )}
        </div>
      </section>

      <section className="mt-8 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-slate-500" />
          <h3 className="text-xs font-semibold text-slate-400">{t.growthNoteTitle}</h3>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{t.growthNote}</p>
        <p className="text-xs text-slate-600 leading-relaxed mt-2">{t.coachNote}</p>
      </section>
    </>
  );
}

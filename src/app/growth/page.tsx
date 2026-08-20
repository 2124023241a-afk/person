"use client";

import { useEffect, useState } from "react";
import AppHeader from "@/components/app-header";
import GrowthSkeleton from "@/components/growth/growth-skeleton";
import GrowthOverview from "@/components/growth/growth-overview";
import CoachWeeklyPanel from "@/components/growth/coach-weekly-panel";
import GrowthRoutines from "@/components/growth/growth-routines";
import GrowthContent from "@/components/growth/growth-content";
import { useI18n, useLang } from "@/lib/i18n";
import { growthEn, growthZh } from "@/lib/growth-strings";
import type {
  CoachMessage,
  CoachSuggestion,
  CourseStatus,
  Goal,
  NextLesson,
  PublicStory,
  ReviewRecord,
} from "@/lib/growth-types";
import type { CourseRecommendation } from "@/lib/courses";
import type { JobFitReport } from "@/lib/job-fit";
import { showConfirm } from "@/lib/toast";

export default function GrowthPage() {
  const t = useI18n(growthZh, growthEn);
  const { lang } = useLang();
  const [job, setJob] = useState<(JobFitReport & { courses: CourseRecommendation[] }) | null>(null);
  const [progress, setProgress] = useState<Record<string, CourseStatus>>({});
  const [lessonProgress, setLessonProgress] = useState<Record<string, { completed: number; total: number }>>({});
  const [nextLessons, setNextLessons] = useState<NextLesson[]>([]);
  const [stories, setStories] = useState<PublicStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [contentEn, setContentEn] = useState("");
  const [tagsEn, setTagsEn] = useState("");
  const [storyMsg, setStoryMsg] = useState("");
  const [reportedMsg, setReportedMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [storyFormOpen, setStoryFormOpen] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [streak, setStreak] = useState(0);
  const [completedAtMap, setCompletedAtMap] = useState<Record<string, string | null>>({});
  const [goalTitle, setGoalTitle] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [goalMsg, setGoalMsg] = useState("");
  const [goalSubmitting, setGoalSubmitting] = useState(false);
  const [moderator, setModerator] = useState(false);
  const [resilienceScores, setResilienceScores] = useState<Record<string, number> | null>(null);
  const [coachQuestion, setCoachQuestion] = useState("");
  const [coachHistory, setCoachHistory] = useState<CoachMessage[]>([]);
  const [coachSuggestions, setCoachSuggestions] = useState<CoachSuggestion[]>([]);
  const [coachBusy, setCoachBusy] = useState(false);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewWentWell, setReviewWentWell] = useState("");
  const [reviewBlockers, setReviewBlockers] = useState("");
  const [reviewNextFocus, setReviewNextFocus] = useState("");
  const [reviewMsg, setReviewMsg] = useState("");
  const [reviewBusy, setReviewBusy] = useState(false);
  const [now] = useState(() => Date.now());

  function load() {
    Promise.all([
      fetch("/api/report/job-fit").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/progress").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/stories").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/goals").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/me").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/assessment/resilience/latest").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/review").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/growth/coach").then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([jobData, progressData, storiesData, goalsData, meData, resilienceData, reviewData, coachData]) => {
        setJob(jobData);
        const map: Record<string, CourseStatus> = {};
        const completed: Record<string, string | null> = {};
        for (const item of progressData?.progress || []) {
          map[item.courseId] = item.status;
          completed[item.courseId] = item.completedAt || null;
        }
        setProgress(map);
        setLessonProgress(progressData?.lessonProgress || {});
        setNextLessons(progressData?.nextLessons || []);
        setCompletedAtMap(completed);
        setStreak(progressData?.streak || goalsData?.streak || 0);
        setStories(storiesData?.stories || []);
        setGoals(goalsData?.goals || []);
        setModerator(Boolean(meData?.isModerator));
        setResilienceScores(
          resilienceData?.current
            ? {
                growthMindset: resilienceData.current.growthMindset,
                learningAgility: resilienceData.current.learningAgility,
                resilience: resilienceData.current.resilience,
                perseverance: resilienceData.current.perseverance,
              }
            : null
        );
        setReviews(reviewData?.reviews || []);
        setCoachHistory(coachData?.conversation || []);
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

  async function setStatus(courseId: string, status: CourseStatus) {
    const res = await fetch("/api/growth/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, status }),
    });
    if (res.ok) {
      const data = await res.json();
      const map: Record<string, CourseStatus> = {};
      const completed: Record<string, string | null> = {};
      for (const item of data.progress) {
        map[item.courseId] = item.status;
        completed[item.courseId] = item.completedAt || null;
      }
      setProgress(map);
      setLessonProgress(data.lessonProgress || {});
      setNextLessons(data.nextLessons || []);
      setCompletedAtMap(completed);
      setStreak(data.streak || 0);
    }
  }

  async function submitStory() {
    if (!title.trim() || !content.trim()) {
      setStoryMsg(t.storyError);
      return;
    }
    setSubmitting(true);
    setStoryMsg("");
    try {
      const res = await fetch("/api/growth/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, tags, titleEn, contentEn, tagsEn }),
      });
      if (res.ok) {
        const data = await res.json();
        setStories([data.story, ...stories]);
        setStreak(data.streak || streak);
        setTitle("");
        setContent("");
        setTags("");
        setTitleEn("");
        setContentEn("");
        setTagsEn("");
        setStoryMsg(t.storySaved);
      } else {
        setStoryMsg(t.storyError);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function reportStory(id: string) {
    showConfirm({
      message: t.reportConfirm,
      confirmLabel: t.report,
      cancelLabel: t.cancel,
      danger: true,
      onConfirm: async () => {
        const res = await fetch(`/api/growth/stories/${id}/report`, { method: "POST" });
        if (res.ok) {
          setStories((prev) => prev.filter((s) => s.id !== id));
          setReportedMsg(t.reported);
        }
      },
    });
  }

  async function createGoal() {
    if (!goalTitle.trim()) {
      setGoalMsg(t.goalError);
      return;
    }
    setGoalSubmitting(true);
    setGoalMsg("");
    try {
      const res = await fetch("/api/growth/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: goalTitle, targetDate: goalTarget || undefined }),
      });
      if (res.ok) {
        const data = await res.json();
        setGoals([data.goal, ...goals]);
        setStreak(data.streak || streak);
        setGoalTitle("");
        setGoalTarget("");
        setGoalMsg(t.goalSaved);
      } else {
        setGoalMsg(t.goalError);
      }
    } finally {
      setGoalSubmitting(false);
    }
  }

  async function setGoalStatus(id: string, status: "active" | "done") {
    const res = await fetch("/api/growth/goals", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setGoals((prev) => prev.map((g) => (g.id === id ? data.goal : g)));
      setStreak(data.streak || streak);
    }
  }

  async function removeGoal(id: string) {
    showConfirm({
      message: t.goalDeleteConfirm,
      confirmLabel: t.goalDelete,
      cancelLabel: t.cancel,
      danger: true,
      onConfirm: async () => {
        const res = await fetch("/api/growth/goals", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        });
        if (res.ok) {
          const data = await res.json();
          setGoals((prev) => prev.filter((g) => g.id !== id));
          setStreak(data.streak || streak);
        }
      },
    });
  }

  async function askCoach(question: string) {
    const q = question.trim();
    if (!q || coachBusy) return;
    setCoachBusy(true);
    try {
      const res = await fetch("/api/growth/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, lang: lang === "zh" ? "zh" : lang === "ja" ? "ja" : "en" }),
      });
      if (res.ok) {
        const data = await res.json();
        setCoachSuggestions(data.suggestions || []);
        setCoachHistory(data.conversation || []);
      }
    } finally {
      setCoachBusy(false);
    }
  }

  async function clearCoach() {
    if (coachBusy) return;
    showConfirm({
      title: t.clearChat,
      message: t.clearChatConfirm,
      confirmLabel: t.clearChat,
      cancelLabel: t.cancel,
      danger: true,
      onConfirm: async () => {
        setCoachBusy(true);
        try {
          const res = await fetch("/api/growth/coach", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ clear: true }),
          });
          if (res.ok) {
            setCoachHistory([]);
            setCoachSuggestions([]);
            setCoachQuestion("");
          }
        } finally {
          setCoachBusy(false);
        }
      }
    });
  }

  async function saveReview() {
    if (reviewBusy) return;
    setReviewBusy(true);
    setReviewMsg("");
    try {
      const res = await fetch("/api/growth/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wentWell: reviewWentWell,
          blockers: reviewBlockers,
          nextFocus: reviewNextFocus,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
        setReviewWentWell("");
        setReviewBlockers("");
        setReviewNextFocus("");
        setReviewOpen(false);
        setReviewMsg(t.reviewSaved);
      }
    } finally {
      setReviewBusy(false);
    }
  }

  if (loading) return <GrowthSkeleton />;

  if (error || !job) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => window.location.reload()} className="mq-primary-btn px-4 py-2">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <GrowthOverview
          job={job}
          progress={progress}
          goals={goals}
          streak={streak}
          storiesCount={stories.length}
          resilienceScores={resilienceScores}
          nextLessons={nextLessons}
          coachHistory={coachHistory}
          coachSuggestions={coachSuggestions}
          coachQuestion={coachQuestion}
          coachBusy={coachBusy}
          setCoachQuestion={setCoachQuestion}
          askCoach={askCoach}
          clearCoach={clearCoach}
        />
        <CoachWeeklyPanel />
        <GrowthRoutines
          job={job}
          goals={goals}
          progress={progress}
          streak={streak}
          reviews={reviews}
          reviewOpen={reviewOpen}
          reviewWentWell={reviewWentWell}
          reviewBlockers={reviewBlockers}
          reviewNextFocus={reviewNextFocus}
          reviewMsg={reviewMsg}
          reviewBusy={reviewBusy}
          now={now}
          resilienceScores={resilienceScores}
          goalTitle={goalTitle}
          goalTarget={goalTarget}
          goalMsg={goalMsg}
          goalSubmitting={goalSubmitting}
          setReviewOpen={setReviewOpen}
          setReviewWentWell={setReviewWentWell}
          setReviewBlockers={setReviewBlockers}
          setReviewNextFocus={setReviewNextFocus}
          saveReview={saveReview}
          createGoal={createGoal}
          setGoalStatus={setGoalStatus}
          removeGoal={removeGoal}
          setGoalTitle={setGoalTitle}
          setGoalTarget={setGoalTarget}
        />
        <GrowthContent
          job={job}
          progress={progress}
          lessonProgress={lessonProgress}
          completedAtMap={completedAtMap}
          stories={stories}
          moderator={moderator}
          storyTitle={title}
          storyContent={content}
          storyTags={tags}
          storyTitleEn={titleEn}
          storyContentEn={contentEn}
          storyTagsEn={tagsEn}
          storyMsg={storyMsg}
          reportedMsg={reportedMsg}
          storyFormOpen={storyFormOpen}
          submitting={submitting}
          setStoryTitle={setTitle}
          setStoryContent={setContent}
          setStoryTags={setTags}
          setStoryTitleEn={setTitleEn}
          setStoryContentEn={setContentEn}
          setStoryTagsEn={setTagsEn}
          setStoryFormOpen={setStoryFormOpen}
          setStatus={setStatus}
          submitStory={submitStory}
          reportStory={reportStory}
        />
      </main>
    </div>
  );
}

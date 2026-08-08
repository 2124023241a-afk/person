"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import TalentOverview from "@/components/report/talent-overview";
import TalentActions from "@/components/report/talent-actions";
import { useI18n } from "@/lib/i18n";
import { talentEn, talentZh } from "@/lib/talent-report-strings";
import type { CourseRecommendation } from "@/lib/courses";
import type { JobFitReport } from "@/lib/job-fit";
import { ArrowRight, Briefcase } from "lucide-react";

export default function TalentReportPage() {
  const t = useI18n(talentZh, talentEn);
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

  if (loading) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" /><main className="max-w-5xl mx-auto px-6 py-8"><div className="animate-pulse space-y-4"><div className="h-8 w-56 bg-navy-850/60 rounded-lg" /><div className="h-4 w-80 bg-navy-850/60 rounded-lg" /><div className="h-44 bg-navy-850/60 rounded-xl" /><div className="h-72 bg-navy-850/60 rounded-xl" /></div></main></div>;
  }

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

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.back} />
      <main className="max-w-5xl mx-auto px-6 py-8 animate-fade-in">
        <TalentOverview report={report} />
        <TalentActions
          report={report}
          share={share}
          copied={copied}
          busy={busy}
          createShare={createShare}
          revokeShare={revokeShare}
          copyLink={copyLink}
        />
      </main>
    </div>
  );
}

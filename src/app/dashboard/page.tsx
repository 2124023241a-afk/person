"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import Onboarding from "@/components/onboarding";
import DashboardSkeleton from "@/components/dashboard/dashboard-skeleton";
import DashboardHero from "@/components/dashboard/dashboard-hero";
import DashboardToday from "@/components/dashboard/dashboard-today";
import DashboardMoreTools from "@/components/dashboard/dashboard-more-tools";
import DashboardOverview from "@/components/dashboard/dashboard-overview";
import DashboardQuickLinks from "@/components/dashboard/dashboard-quick-links";
import { useI18n } from "@/lib/i18n";
import { dashboardEn, dashboardJa, dashboardZh } from "@/lib/dashboard-strings";
import type { OverviewData } from "@/lib/dashboard-types";

export default function Dashboard() {
  const router = useRouter();
  const t = useI18n(dashboardZh, dashboardEn, dashboardJa);
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [view, setView] = useState<"core" | "all">("core");
  const [now] = useState(() => Date.now());
  const [dailyDone, setDailyDone] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem("mindquest-daily-reset");
      const parsed = raw ? JSON.parse(raw) : null;
      const today = new Date().toLocaleDateString("en-CA");
      return parsed && parsed.date === today ? parsed.items : {};
    } catch {
      return {};
    }
  });
  const [dailyStreak, setDailyStreak] = useState<number | null>(null);
  const [invite, setInvite] = useState<{ code: string; count: number; url: string } | null>(null);
  const [inviteCopied, setInviteCopied] = useState(false);

  async function toggleDaily(key: string) {
    if (dailyDone[key]) return;
    const next = { ...dailyDone, [key]: true };
    setDailyDone(next);
    const today = new Date().toLocaleDateString("en-CA");
    localStorage.setItem("mindquest-daily-reset", JSON.stringify({ date: today, items: next }));
    try {
      const res = await fetch("/api/growth/activity", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setDailyStreak(typeof data.streak === "number" ? data.streak : null);
      }
    } catch {
      // The completion state is already saved locally.
    }
  }

  async function copyInvite() {
    if (!invite) return;
    await navigator.clipboard.writeText(window.location.origin + invite.url);
    setInviteCopied(true);
    setTimeout(() => setInviteCopied(false), 1600);
  }

  useEffect(() => {
    fetch("/api/growth/invite")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setInvite(d);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/profile/overview")
      .then((r) => {
        if (r.status === 401) {
          router.push("/login");
          return null;
        }
        return r.ok ? r.json() : Promise.reject();
      })
      .then((d) => {
        if (d) setData(d);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, [router]);

  if (loading) return <DashboardSkeleton />;

  if (error || !data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader />
        <div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}>
          <div className="text-center">
            <p className="text-slate-400 mb-4">{t.loadError}</p>
            <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold hover:bg-indigo-400 transition-colors">{t.retry}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader userName={data.user.name} showUser />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
        <DashboardHero data={data} now={now} />
        <DashboardToday data={data} now={now} />
        <DashboardMoreTools
          dailyDone={dailyDone}
          dailyStreak={dailyStreak}
          toggleDaily={toggleDaily}
          invite={invite}
          inviteCopied={inviteCopied}
          copyInvite={copyInvite}
        />
        <DashboardOverview data={data} view={view} setView={setView} />
        <DashboardQuickLinks data={data} />
      </main>
      <Onboarding enabled={data.completion.sixDone === 0} />
    </div>
  );
}

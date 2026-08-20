"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/app-header";
import IntegratedOverview from "@/components/report/integrated-overview";
import IntegratedDetails from "@/components/report/integrated-details";
import { useAuth } from "@/components/providers";
import { useI18n } from "@/lib/i18n";
import { integratedEn, integratedZh } from "@/lib/integrated-report-strings";
import type { IntegratedReport } from "@/lib/integrated";

export default function IntegratedReportPage() {
  const t = useI18n(integratedZh, integratedEn);
  const { user } = useAuth();
  const isPro = user?.plan === "pro";
  const [data, setData] = useState<IntegratedReport | { error: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/report/integrated").then(r => r.json()).then(d => {
      setData(d);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-navy-950 flex items-center justify-center"><div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (!data || "error" in data) {
    return <div className="min-h-screen bg-navy-950 text-white"><AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} /><div className="flex items-center justify-center" style={{ minHeight: "calc(100vh - 56px)" }}><div className="text-center"><p className="text-slate-400 mb-4">{t.error}</p><Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300">{t.dashboard}</Link></div></div></div>;
  }
  const unlockInfo = data && "unlocked" in data ? (data as IntegratedReport & { unlocked?: boolean }) : null;
  const hasAccess = isPro || Boolean(unlockInfo?.unlocked);

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <IntegratedOverview report={data} />
        <IntegratedDetails report={data} isPro={hasAccess} />
      </main>
    </div>
  );
}

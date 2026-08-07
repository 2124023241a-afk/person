"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/app-header";
import ProfileSkeleton from "@/components/profile/profile-skeleton";
import ProfileHero from "@/components/profile/profile-hero";
import ProfileTestHub from "@/components/profile/profile-test-hub";
import ProfileActions from "@/components/profile/profile-actions";
import { useI18n } from "@/lib/i18n";
import { profileEn, profileJa, profileZh } from "@/lib/profile-strings";
import type { OverviewData } from "@/lib/profile-types";
import { showConfirm } from "@/lib/toast";

export default function ProfileOverviewPage() {
  const router = useRouter();
  const t = useI18n(profileZh, profileEn, profileJa);
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const [now] = useState(() => Date.now());
  const [normsOptIn, setNormsOptIn] = useState(false);
  const [normsBusy, setNormsBusy] = useState(false);

  useEffect(() => {
    fetch("/api/profile/overview").then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => {
      setData(d);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
      setError(true);
    });
  }, []);

  useEffect(() => {
    fetch("/api/user/norms").then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (d) setNormsOptIn(Boolean(d.optedIn));
    }).catch(() => {});
  }, []);

  async function deleteAccount() {
    const email = data?.user.email || "";
    showConfirm({
      title: t.deleteAccount,
      message: `${t.deleteConfirm} ${t.deleteExportHint}`,
      confirmLabel: t.deleteAccount,
      cancelLabel: t.cancel,
      danger: true,
      confirmText: email,
      confirmTextLabel: t.deleteTypeEmail,
      onConfirm: async () => {
        await fetch("/api/user", { method: "DELETE" });
        router.push("/");
        router.refresh();
      },
    });
  }

  async function changePassword() {
    setPwMsg("");
    const res = await fetch("/api/user/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    if (res.ok) {
      setPwMsg(t.passwordChanged);
      setCurrentPassword("");
      setNewPassword("");
      setShowPassword(false);
    } else {
      setPwMsg(t.passwordError);
    }
  }

  async function toggleNorms() {
    if (normsBusy) return;
    setNormsBusy(true);
    try {
      const res = await fetch("/api/user/norms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optedIn: !normsOptIn }),
      });
      if (res.ok) {
        const d = await res.json();
        setNormsOptIn(Boolean(d.optedIn));
      }
    } finally {
      setNormsBusy(false);
    }
  }

  if (loading) return <ProfileSkeleton />;

  if (error || !data) {
    return (
      <div className="min-h-screen bg-navy-950 text-white">
        <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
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
      <AppHeader showUser backTo="/dashboard" backLabel={t.dashboard} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
        <ProfileHero data={data} now={now} />
        <ProfileTestHub data={data} />
        <ProfileActions
          data={data}
          normsOptIn={normsOptIn}
          normsBusy={normsBusy}
          toggleNorms={toggleNorms}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          currentPassword={currentPassword}
          setCurrentPassword={setCurrentPassword}
          newPassword={newPassword}
          setNewPassword={setNewPassword}
          pwMsg={pwMsg}
          changePassword={changePassword}
          deleteAccount={deleteAccount}
        />
      </main>
    </div>
  );
}

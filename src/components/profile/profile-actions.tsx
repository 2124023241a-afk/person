import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { profileEn, profileJa, profileZh } from "@/lib/profile-strings";
import type { OverviewData } from "@/lib/profile-types";
import ScoreShareCard from "@/components/score-share-card";
import {
  ArrowRight,
  Briefcase,
  Download,
  FolderKanban,
  GraduationCap,
  Lock,
  ShieldCheck,
  Trash2,
} from "lucide-react";

export default function ProfileActions({
  data,
  normsOptIn,
  normsBusy,
  toggleNorms,
  showPassword,
  setShowPassword,
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  pwMsg,
  changePassword,
  deleteAccount,
}: {
  data: OverviewData;
  normsOptIn: boolean;
  normsBusy: boolean;
  toggleNorms: () => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  currentPassword: string;
  setCurrentPassword: (value: string) => void;
  newPassword: string;
  setNewPassword: (value: string) => void;
  pwMsg: string;
  changePassword: () => void;
  deleteAccount: () => void;
}) {
  const t = useI18n(profileZh, profileEn, profileJa);
  const zhMode = t === profileZh;

  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl border border-emerald-500/20 bg-navy-900/70 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-semibold">{t.talentTitle}</h2>
          </div>
          <div className="space-y-3">
            {data.talent.length > 0 ? data.talent.map((r, i) => (
              <Link key={r.key} href={`/report/talent/${r.key}`} className="flex items-center gap-3 group">
                <span className="w-5 text-xs text-slate-500 font-medium text-right shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-medium group-hover:text-emerald-300 transition-colors">{zhMode ? r.nameZh : r.nameEn}</p>
                    <span className="text-xs font-semibold text-emerald-400">{r.fitScore}%</span>
                  </div>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: r.fitScore + "%" }} />
                  </div>
                </div>
              </Link>
            )) : <p className="text-xs text-slate-500">{t.notDone}</p>}
          </div>
          <Link href="/report/talent" className="mt-4 inline-flex items-center gap-1 text-xs text-emerald-400">{t.talentCta}<ArrowRight className="w-3 h-3" /></Link>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-navy-900/70 p-6">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-semibold">{t.growthTitle}</h2>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: t.saved, value: data.growth.saved, color: "text-slate-300" },
              { label: t.learning, value: data.growth.inProgress, color: "text-amber-400" },
              { label: t.doneShort, value: data.growth.done, color: "text-emerald-400" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-navy-950 border border-navy-800/50 p-3 text-center">
                <p className={"text-xl font-bold " + s.color}>{s.value}</p>
                <p className="text-[10px] text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <Link href="/growth" className="inline-flex items-center gap-1 text-xs text-cyan-400">{t.growthCta}<ArrowRight className="w-3 h-3" /></Link>
        </div>
      </section>

      <ScoreShareCard
        name={data.user.name}
        overallScore={data.overallScore}
        mbti={data.mbti?.type ?? null}
        completed={data.completion.sixDone}
        assessments={data.assessments}
      />

      <section className="mt-4 p-5 rounded-2xl border border-emerald-500/20 bg-navy-900/50 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center"><FolderKanban className="w-4 h-4" /></div>
            <div>
              <h2 className="text-sm font-semibold">{t.portfolioTitle}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.portfolioDesc}</p>
            </div>
          </div>
          <Link href="/portfolio" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-400 transition-colors">{t.portfolioCta}<ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
      </section>

      <section className="mt-4 p-5 rounded-2xl border border-violet-500/20 bg-navy-900/50 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
            <div>
              <h2 className="text-sm font-semibold">{t.normsTitle}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.normsDesc}</p>
            </div>
          </div>
          <button onClick={toggleNorms} disabled={normsBusy} className={"inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 " + (normsOptIn ? "bg-violet-500 text-white hover:bg-violet-400" : "border border-violet-500/30 text-violet-400 hover:bg-violet-500/10")}>
            {normsOptIn ? t.normsOn : t.normsOff}
          </button>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl border border-navy-800/50 bg-navy-900/50 no-print">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-500/10 text-slate-400 flex items-center justify-center"><Trash2 className="w-4 h-4" /></div>
          <div>
            <h2 className="text-sm font-semibold">{t.privacyTitle}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.exportData} / {t.deleteAccount}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <a href="/api/user/export" download className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition-colors"><Download className="w-3.5 h-3.5" />{t.exportData}</a>
          <button onClick={deleteAccount} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-500/30 text-red-400 text-xs font-semibold hover:bg-red-500/10 transition-colors"><Trash2 className="w-3.5 h-3.5" />{t.deleteAccount}</button>
        </div>
      </section>

      <section className="mt-4 p-5 rounded-2xl border border-navy-800/50 bg-navy-900/50 no-print">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-slate-400" />
            <h2 className="text-sm font-semibold">{t.changePassword}</h2>
          </div>
          <button onClick={() => setShowPassword(!showPassword)} className="text-xs text-slate-400 hover:text-slate-200 transition-colors">{showPassword ? t.hide : t.changePassword}</button>
        </div>
        {showPassword && (
          <div className="grid gap-3 sm:grid-cols-3">
            <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder={t.currentPasswordLabel} aria-label={t.currentPasswordLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-indigo-500 transition-colors" />
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder={t.newPasswordLabel} aria-label={t.newPasswordLabel} className="px-3 py-2 rounded-lg bg-navy-950 border border-slate-700 text-white placeholder:text-slate-600 text-xs focus:outline-none focus:border-indigo-500 transition-colors" />
            <button onClick={changePassword} className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition-colors">{t.save}</button>
          </div>
        )}
        {pwMsg && <p className="text-xs text-slate-400 mt-3">{pwMsg}</p>}
      </section>
    </>
  );
}

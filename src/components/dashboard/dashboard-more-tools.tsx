import RemindersPanel from "@/components/reminders-panel";
import { useI18n } from "@/lib/i18n";
import { dashboardEn, dashboardJa, dashboardZh } from "@/lib/dashboard-strings";
import {
  CheckCircle2,
  Focus,
  Footprints,
  HandHeart,
  Heart,
  PenLine,
  Sparkles,
  Users,
} from "lucide-react";

export default function DashboardMoreTools({
  dailyDone,
  dailyStreak,
  toggleDaily,
  invite,
  inviteCopied,
  copyInvite,
}: {
  dailyDone: Record<string, boolean>;
  dailyStreak: number | null;
  toggleDaily: (key: string) => void;
  invite: { code: string; count: number; url: string } | null;
  inviteCopied: boolean;
  copyInvite: () => void;
}) {
  const t = useI18n(dashboardZh, dashboardEn, dashboardJa);
  const dailyItems = [
    { key: "gratitude", label: t.dailyGratitude, icon: <Heart className="w-4 h-4" />, accent: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
    { key: "journal", label: t.dailyJournal, icon: <PenLine className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    { key: "kindness", label: t.dailyKindness, icon: <HandHeart className="w-4 h-4" />, accent: "text-pink-400 bg-pink-500/10 border-pink-500/20" },
    { key: "move", label: t.dailyMove, icon: <Footprints className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { key: "focus", label: t.dailyFocus, icon: <Focus className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
  ];
  const dailyCount = dailyItems.filter((d) => dailyDone[d.key]).length;
  const dailyComplete = dailyCount === dailyItems.length;

  return (
    <details className="mq-surface rounded-xl p-4 mb-8 group">
      <summary className="cursor-pointer select-none flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-slate-200">
        <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-emerald-400" />{t.moreToolsTitle}</span>
        <span className="text-[10px] font-normal text-slate-500">{t.moreToolsHint}</span>
      </summary>
      <div className="mt-4 space-y-6">
        <section className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-navy-900/80 to-navy-950/80 p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="mq-icon-tile w-8 h-8 shrink-0"><Heart className="w-4 h-4 text-emerald-400" /></span>
              <div>
                <h2 className="text-sm font-semibold">{t.dailyResetTitle}</h2>
                <p className="text-xs text-slate-500">{t.dailyResetDesc}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs font-mono text-emerald-400">{t.dailyResetProgress.replace("{n}", String(dailyCount))}</p>
              <div className="w-28 h-1.5 bg-navy-850/60 rounded-full overflow-hidden mt-1.5 ml-auto">
                <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: (dailyCount / dailyItems.length) * 100 + "%" }} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {dailyItems.map((item) => {
              const done = Boolean(dailyDone[item.key]);
              return (
                <button
                  key={item.key}
                  onClick={() => toggleDaily(item.key)}
                  disabled={done}
                  aria-pressed={done}
                  className={
                    "flex min-h-[72px] items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-colors " +
                    (done ? "border-emerald-500/40 bg-emerald-500/10" : "border-white/10 bg-white/[0.03] hover:border-emerald-500/40 hover:bg-emerald-500/5")
                  }
                >
                  <span className={"w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border " + (done ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" : item.accent)}>{item.icon}</span>
                  <span className="flex-1 min-w-0">
                    <span className={"block text-xs font-medium leading-snug break-words " + (done ? "text-emerald-300" : "text-slate-200")}>{item.label}</span>
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </button>
              );
            })}
          </div>
          {dailyComplete && (
            <p className="mt-3 text-xs text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t.dailyResetDone}
              {dailyStreak !== null && <span className="text-slate-400">· {t.todayStreak.replace("{n}", String(dailyStreak))}</span>}
            </p>
          )}
        </section>

        <RemindersPanel />

        {invite && (
          <section className="mb-8 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-navy-900/80 to-navy-950/80 p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="mq-icon-tile w-8 h-8 shrink-0"><Users className="w-4 h-4 text-violet-400" /></span>
                <div>
                  <h2 className="text-sm font-semibold">{t.inviteTitle}</h2>
                  <p className="text-xs text-slate-500">{t.inviteDesc}</p>
                </div>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">{t.inviteCount.replace("{n}", String(invite.count))}</span>
            </div>
            <div className="flex gap-3">
              <input readOnly value={`${window.location.origin}${invite.url}`} aria-label={t.inviteCopy} className="mq-input flex-1 min-w-0 text-xs" />
              <button onClick={copyInvite} className="mq-ghost-btn px-3 py-2 text-xs shrink-0">{inviteCopied ? t.inviteCopied : t.inviteCopy}</button>
            </div>
          </section>
        )}
      </div>
    </details>
  );
}

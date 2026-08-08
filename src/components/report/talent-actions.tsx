import { useI18n } from "@/lib/i18n";
import { talentEn, talentZh } from "@/lib/talent-report-strings";
import type { CourseRecommendation } from "@/lib/courses";
import type { JobFitReport } from "@/lib/job-fit";
import TalentShareCard from "@/components/talent-share-card";
import {
  Building2,
  Check,
  Copy,
  Printer,
  RefreshCw,
  Share2,
} from "lucide-react";

export default function TalentActions({
  report,
  share,
  copied,
  busy,
  createShare,
  revokeShare,
  copyLink,
}: {
  report: JobFitReport & { courses: CourseRecommendation[] };
  share: { url: string; createdAt: string; expiresAt: string } | null;
  copied: boolean;
  busy: boolean;
  createShare: () => void;
  revokeShare: () => void;
  copyLink: () => void;
}) {
  const t = useI18n(talentZh, talentEn);

  return (
    <>
      <TalentShareCard report={report} />

      <section className="mq-surface rounded-xl p-6 mb-8 no-print">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-pink-500/15 text-pink-400 flex items-center justify-center"><Share2 className="w-4 h-4" /></div>
            <div>
              <h2 className="text-sm font-semibold">{t.shareTitle}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.shareDesc}</p>
            </div>
          </div>
          <span className={"text-[10px] px-2 py-1 rounded-full border font-medium " + (share ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" : "text-slate-500 border-slate-700 bg-navy-850/50")}>
            {share ? t.shareActive : t.shareInactive}
          </span>
        </div>
        {share ? (
          <div className="space-y-3">
            <div className="flex gap-2">
              <input readOnly value={window.location.origin + share.url} aria-label="Share link" className="flex-1 px-3 py-2.5 rounded-lg bg-navy-950 border border-slate-700 text-slate-200 text-xs focus:outline-none focus:border-pink-500 transition-colors" />
              <button onClick={copyLink} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition-colors">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}{copied ? t.copied : t.copyLink}
              </button>
              <button onClick={revokeShare} disabled={busy} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-600 text-slate-300 text-xs font-semibold hover:bg-slate-700 disabled:opacity-50 transition-colors">{t.revoke}</button>
            </div>
            <p className="text-[10px] text-slate-600">{t.expires}</p>
          </div>
        ) : (
          <button onClick={createShare} disabled={busy} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-pink-500 text-white text-xs font-semibold hover:bg-pink-400 disabled:opacity-50 transition-colors">
            <Share2 className="w-3.5 h-3.5" />{t.createShare}
          </button>
        )}
        {share && (
          <button onClick={createShare} disabled={busy} className="mt-3 inline-flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-slate-300 transition-colors">
            <RefreshCw className="w-3 h-3" />{t.regenShare}
          </button>
        )}
      </section>

      <section className="flex items-start justify-between gap-4 p-5 rounded-xl border border-navy-800/50 bg-navy-900/50 mb-8 no-print">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center"><Printer className="w-4 h-4" /></div>
          <div>
            <h2 className="text-sm font-semibold">{t.print}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.printDesc}</p>
          </div>
        </div>
        <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 text-white text-xs font-semibold hover:bg-cyan-400 transition-colors"><Printer className="w-3.5 h-3.5" />{t.print}</button>
      </section>

      <section className="p-5 rounded-xl border border-navy-800/50 bg-navy-900/50">
        <div className="flex items-center gap-2 mb-2">
          <Building2 className="w-4 h-4 text-slate-500" />
          <h3 className="text-xs font-semibold text-slate-400">{t.methodology}</h3>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{t.methodologyDesc}</p>
      </section>
    </>
  );
}

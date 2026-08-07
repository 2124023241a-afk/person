import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { dashboardEn, dashboardJa, dashboardZh } from "@/lib/dashboard-strings";
import type { OverviewData } from "@/lib/dashboard-types";
import {
  ArrowRight,
  Brain,
  Briefcase,
  CalendarDays,
  Compass,
  Crown,
  FolderKanban,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export default function DashboardQuickLinks({ data }: { data: OverviewData }) {
  const t = useI18n(dashboardZh, dashboardEn, dashboardJa);

  return (
    <section className="mb-8">
      <div className="mq-section-head mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
        <Compass className="w-4 h-4 text-indigo-400" />
        <h2 className="text-sm font-semibold">{t.quickTitle}</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mq-stagger">
        <Link href="/plan" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-amber-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-amber-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.myPlan}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/assessments" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Compass className="w-4 h-4 text-indigo-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.assessmentCenter}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/report/integrated" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-indigo-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Sparkles className="w-4 h-4 text-indigo-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.integrated}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/report/talent" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-emerald-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Briefcase className="w-4 h-4 text-emerald-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.talent}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/growth" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-cyan-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><TrendingUp className="w-4 h-4 text-cyan-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.growth}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/pricing" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-pink-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Crown className="w-4 h-4 text-pink-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{data.user.plan === "pro" ? t.membership : t.pricing}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-pink-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/portfolio" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-emerald-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><FolderKanban className="w-4 h-4 text-emerald-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.portfolio}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/report/cognition" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-cyan-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><Brain className="w-4 h-4 text-cyan-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.cognition}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
        <Link href="/timeline" className="mq-surface mq-surface-hover mq-hover-glow flex items-center gap-2.5 p-4 rounded-xl border-indigo-500/20 group">
          <span className="mq-icon-tile w-8 h-8 shrink-0"><CalendarDays className="w-4 h-4 text-indigo-400" /></span><span className="text-xs font-medium leading-snug break-words min-w-0 flex-1">{t.timeline}</span><ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
        </Link>
      </div>
    </section>
  );
}

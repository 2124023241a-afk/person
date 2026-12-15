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
  const links = [
    { href: "/plan", label: t.myPlan, icon: <Sparkles className="h-4 w-4" /> },
    { href: "/assessments", label: t.assessmentCenter, icon: <Compass className="h-4 w-4" /> },
    { href: "/report/integrated", label: t.integrated, icon: <Sparkles className="h-4 w-4" /> },
    { href: "/report/talent", label: t.talent, icon: <Briefcase className="h-4 w-4" /> },
    { href: "/growth", label: t.growth, icon: <TrendingUp className="h-4 w-4" /> },
    { href: "/pricing", label: data.user.plan === "pro" ? t.membership : t.pricing, icon: <Crown className="h-4 w-4" /> },
    { href: "/portfolio", label: t.portfolio, icon: <FolderKanban className="h-4 w-4" /> },
    { href: "/report/cognition", label: t.cognition, icon: <Brain className="h-4 w-4" /> },
    { href: "/timeline", label: t.timeline, icon: <CalendarDays className="h-4 w-4" /> },
  ];

  return (
    <section className="mb-8">
      <div className="mq-section-head mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
        <Compass className="w-4 h-4 text-indigo-400" />
        <h2 className="text-sm font-semibold">{t.quickTitle}</h2>
      </div>
      <div className="grid grid-cols-1 border-t border-[var(--mq-border)] sm:grid-cols-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="group flex items-center gap-3 border-b border-[var(--mq-border)] px-1 py-3.5 text-sm text-[var(--mq-muted)] transition-colors hover:bg-[var(--mq-surface-muted)] hover:text-[var(--mq-text)]">
            <span className="text-[var(--mq-muted)]">{link.icon}</span>
            <span className="min-w-0 flex-1">{link.label}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import { profileEn, profileJa, profileZh } from "@/lib/profile-strings";
import type { OverviewData } from "@/lib/profile-types";
import { funTypeLabel } from "@/lib/fun-labels";
import ProfileScoreRing from "@/components/profile/profile-score-ring";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import {
  Activity,
  Brain,
  Compass,
  Crown,
  GraduationCap,
  HeartHandshake,
  Puzzle,
  Ruler,
  Sparkles,
  Sunrise,
  Target,
  TrendingDown,
  TrendingUp,
  UserRound,
  Zap,
} from "lucide-react";

const pillarLabels: Record<string, { en: string; zh: string; ja: string }> = {
  bigFive: { en: "Big Five", zh: "大五人格", ja: "Big Five" },
  multipleIntelligence: { en: "Intelligence", zh: "多元智能", ja: "知能" },
  values: { en: "Values", zh: "价值观", ja: "価値観" },
  eq: { en: "EQ & Social", zh: "情商与社会", ja: "EQ" },
  capability: { en: "Capability", zh: "能力档案", ja: "能力" },
  cognitive: { en: "Cognition", zh: "认知能力", ja: "認知" },
};

const assessmentIcons: Record<string, React.ReactNode> = {
  bigFive: <UserRound className="w-4 h-4" />,
  multipleIntelligence: <Brain className="w-4 h-4" />,
  values: <Compass className="w-4 h-4" />,
  eq: <HeartHandshake className="w-4 h-4" />,
  capability: <Ruler className="w-4 h-4" />,
  cognitive: <Zap className="w-4 h-4" />,
};

const assessmentColors: Record<string, { chip: string }> = {
  bigFive: { chip: "text-[var(--mq-primary)] border-[var(--mq-border)] bg-transparent" },
  multipleIntelligence: { chip: "text-[var(--mq-primary)] border-[var(--mq-border)] bg-transparent" },
  values: { chip: "text-[var(--mq-primary)] border-[var(--mq-border)] bg-transparent" },
  eq: { chip: "text-[var(--mq-primary)] border-[var(--mq-border)] bg-transparent" },
  capability: { chip: "text-[var(--mq-primary)] border-[var(--mq-border)] bg-transparent" },
  cognitive: { chip: "text-[var(--mq-primary)] border-[var(--mq-border)] bg-transparent" },
};

export default function ProfileHero({ data, now }: { data: OverviewData; now: number }) {
  const t = useI18n(profileZh, profileEn, profileJa);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === profileZh;
  const radarData = data.pillars.map((p) => ({
    dimension: jaMode ? (pillarLabels[p.key]?.ja || p.key) : zhMode ? (pillarLabels[p.key]?.zh || p.key) : (pillarLabels[p.key]?.en || p.key),
    score: p.available ? p.score : 0,
  }));
  const doneRows = data.assessments.filter((a) => a.done);
  const strengths = [...doneRows].sort((a, b) => b.score - a.score).slice(0, 3);
  const gaps = [...doneRows].sort((a, b) => a.score - b.score).slice(0, 2);
  const initials = Array.from(data.user.name.trim() || "U")[0];
  const extraDone = [Boolean(data.mbti), data.resilience.done, data.lifestyle.done].filter(Boolean).length;
  const labDone = [data.decision.done, data.sjt.done, data.cognitiveLab.done, data.criticalThinking.done, data.nBack.done, data.processingSpeed.done, data.taskSwitching.done].filter(Boolean).length;
  const archiveDone = [data.wellbeing.done, data.interpersonal.done, data.risk.done, data.disc.done, data.financial.done, data.jungian.done].filter(Boolean).length;
  const funDone = [data.chronotype.done, data.brainDominance.done, data.learningStyle.done].filter(Boolean).length;
  const coreDone = data.assessments.filter((a) => a.done).length;
  const trialDays = data.user.trialEndsAt && now ? Math.max(0, Math.ceil((new Date(data.user.trialEndsAt).getTime() - now) / 86400000)) : 0;
  const totalDone = coreDone + labDone + archiveDone + extraDone + funDone + (data.characterStrengths.done ? 1 : 0);
  const snapshotChips = [
    { label: t.snapshotMbti, value: data.mbti ? data.mbti.type : null, href: data.mbti ? "/report/mbti/latest" : "/assessment/mbti", icon: <Puzzle className="w-3.5 h-3.5" />, accent: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { label: t.snapshotChrono, value: data.chronotype.done ? funTypeLabel("chronotype", data.chronotype.type, lang) : null, href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype", icon: <Sunrise className="w-3.5 h-3.5" />, accent: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { label: t.snapshotBrain, value: data.brainDominance.done ? funTypeLabel("brain", data.brainDominance.type, lang) : null, href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance", icon: <Brain className="w-3.5 h-3.5" />, accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    { label: t.snapshotLearn, value: data.learningStyle.done ? funTypeLabel("learning", data.learningStyle.type, lang) : null, href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style", icon: <GraduationCap className="w-3.5 h-3.5" />, accent: "text-teal-400 bg-teal-500/10 border-teal-500/20" },
    { label: t.snapshotCharacter, value: data.characterStrengths.done ? (zhMode ? data.characterStrengths.top[0]?.labelZh : jaMode ? data.characterStrengths.top[0]?.labelJa : data.characterStrengths.top[0]?.labelEn) : null, href: data.characterStrengths.done ? "/report/character-strengths/latest" : "/assessment/character-strengths", icon: <Sparkles className="w-3.5 h-3.5" />, accent: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  ];

  return (
    <>
      <section className="relative overflow-hidden rounded-2xl mq-surface mq-surface-rich mq-accent-glow p-6 md:p-8 mb-8">
        <div className="pointer-events-none absolute inset-0 mq-hero-wash" />
        <div className="relative flex flex-wrap sm:flex-nowrap items-start gap-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-[var(--mq-primary)] text-xl font-bold text-white">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-semibold tracking-tight break-words">{t.title}</h1>
              {data.user.plan === "pro" && <span className="mq-badge bg-pink-500/15 text-pink-400 border-pink-500/25">PRO</span>}
              {data.user.stripeStatus && ["active", "trialing", "past_due"].includes(data.user.stripeStatus) && <span className="mq-badge bg-cyan-500/15 text-cyan-400 border-cyan-500/25">{t.subscribed}</span>}
            </div>
            <p className="text-sm text-slate-400 break-words">{t.subtitle}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="mq-badge">{t.completion} {data.completion.sixDone}/6</span>
              {data.user.isTrial && <span className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">{t.trialBadge} · {t.trialDays.replace("{n}", String(trialDays))}</span>}
              <span className="mq-badge"><Crown className={"w-3 h-3 " + (data.user.plan === "pro" ? "text-pink-400" : "text-slate-500")} />{data.user.plan === "pro" ? "Pro" : "Free"}</span>
              {data.shareActive && <span className="mq-badge bg-emerald-500/10 border-emerald-500/20 text-emerald-400">{t.shareNote}</span>}
            </div>
          </div>
          <div className="ml-auto hidden items-center gap-4 shrink-0 sm:flex">
            <ProfileScoreRing value={data.overallScore} color="#2457d6" />
            <div className="hidden sm:block w-[180px] shrink-0">
              <p className="text-xs text-slate-400 whitespace-nowrap">{t.overall}</p>
              <p className="text-[10px] text-slate-500 mt-1 leading-snug break-words">{t.overallSub}</p>
            </div>
          </div>
        </div>
      </section>

      {coreDone === 0 ? (
        <section data-profile-empty className="mb-8 grid gap-8 border-y border-[var(--mq-border)] py-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
          <div>
            <h2 className="mq-display max-w-2xl text-3xl leading-tight text-[var(--mq-text)]">{t.emptyTitle}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--mq-muted)]">{t.emptyDesc}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/assessment/big-five/take" className="mq-primary-btn px-5">{t.emptyCta}</Link>
              <Link href="/report/preview" className="mq-ghost-btn px-5">{t.emptySample}</Link>
            </div>
          </div>
          <div className="border-t border-[var(--mq-border)] pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            {[t.emptyExpect1, t.emptyExpect2, t.emptyExpect3].map((item, index) => (
              <div key={item} className="flex items-start gap-3 border-b border-[var(--mq-border)] py-3 last:border-b-0">
                <span className="mq-numeral text-xs text-[var(--mq-muted)]">0{index + 1}</span>
                <span className="text-sm leading-6 text-[var(--mq-text)]">{item}</span>
              </div>
            ))}
          </div>
        </section>
      ) : (
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <div className="lg:col-span-2 mq-surface rounded-2xl p-6">
          <div className="mq-section-head">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
            <Activity className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold">{t.radarTitle}</h2>
            <span className="mq-eyebrow">{t.completion} {data.completion.sixDone}/6</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%" margin={{ top: 40, right: 40, bottom: 40, left: 40 }}>
              <PolarGrid stroke="var(--mq-border)" />
              <PolarAngleAxis dataKey="dimension" tick={{ fill: "var(--mq-muted)", fontSize: 12 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="score" dataKey="score" stroke="var(--mq-primary)" fill="var(--mq-primary)" fillOpacity={0.18} />
            </RadarChart>
          </ResponsiveContainer>
          <p className="text-[11px] text-slate-500 mt-3">{t.radarNote}</p>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-[var(--mq-border)] bg-[var(--mq-surface)] p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-semibold">{t.strengthsTitle}</h2>
            </div>
            {strengths.length > 0 ? (
              <div className="space-y-2.5">
                {strengths.map((a) => {
                  const color = assessmentColors[a.key] || assessmentColors.bigFive;
                  return (
                    <Link key={a.key} href={a.href} className="flex items-center gap-3 group">
                      <span className={"w-8 h-8 rounded-lg flex items-center justify-center shrink-0 " + color.chip}>{assessmentIcons[a.key]}</span>
                      <span className="flex-1 min-w-0 text-xs font-medium truncate group-hover:text-emerald-300 transition-colors">{zhMode ? a.labelZh : a.labelEn}</span>
                      <span className="text-xs font-mono text-emerald-400">{Math.round(a.score)}%</span>
                    </Link>
                  );
                })}
              </div>
            ) : <p className="text-xs text-slate-500">{t.noAbilityData}</p>}
          </div>
          <div className="rounded-lg border border-[var(--mq-border)] bg-[var(--mq-surface)] p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-4 h-4 text-amber-400" />
              <h2 className="text-sm font-semibold">{t.gapsTitle}</h2>
            </div>
            {gaps.length > 0 ? (
              <div className="space-y-2.5">
                {gaps.map((a) => {
                  const color = assessmentColors[a.key] || assessmentColors.bigFive;
                  return (
                    <Link key={a.key} href={a.href} className="flex items-center gap-3 group">
                      <span className={"w-8 h-8 rounded-lg flex items-center justify-center shrink-0 " + color.chip}>{assessmentIcons[a.key]}</span>
                      <span className="flex-1 min-w-0 text-xs font-medium truncate group-hover:text-amber-300 transition-colors">{zhMode ? a.labelZh : a.labelEn}</span>
                      <span className="text-xs font-mono text-amber-400">{Math.round(a.score)}%</span>
                    </Link>
                  );
                })}
              </div>
            ) : <p className="text-xs text-slate-500">{t.noAbilityData}</p>}
          </div>
        </div>
      </section>
      )}

      <section className="mb-8">
        <div className="mq-section-head">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-semibold">{t.snapshotTitle}</h2>
          <span className="mq-eyebrow">{t.snapshotSub}</span>
        </div>
        <div className="mq-surface rounded-2xl p-5">
          <div className="flex flex-wrap gap-2">
            {snapshotChips.map((chip) => (
              <Link key={chip.label} href={chip.href} className={"mq-chip " + chip.accent + (chip.value ? "" : " opacity-70")}>
                {chip.icon}
                <span>{chip.label}</span>
                <span className={chip.value ? "text-slate-100" : "text-slate-500"}>{chip.value || t.snapshotNotDone}</span>
              </Link>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 mt-4">{t.snapshotHint}</p>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8 mq-stagger">
        {[
          { label: t.statOverall, value: data.overallScore != null ? `${Math.round(data.overallScore)}/100` : "—", icon: <Target className="w-4 h-4" />, accent: "text-indigo-400 bg-indigo-500/10" },
          { label: t.statCore, value: `${coreDone}/6`, icon: <Compass className="w-4 h-4" />, accent: "text-cyan-400 bg-cyan-500/10" },
          { label: t.statTests, value: `${totalDone}/18`, icon: <Activity className="w-4 h-4" />, accent: "text-emerald-400 bg-emerald-500/10" },
          { label: t.statGrowth, value: `${data.growth.saved}/${data.growth.inProgress}/${data.growth.done}`, icon: <TrendingUp className="w-4 h-4" />, accent: "text-amber-400 bg-amber-500/10" },
        ].map((stat) => (
          <div key={stat.label} className="mq-surface rounded-xl p-4">
            <div className={"w-8 h-8 rounded-lg flex items-center justify-center mb-3 " + stat.accent}>{stat.icon}</div>
            <p className="text-[10px] text-slate-500 mb-1">{stat.label}</p>
            <p className="text-lg font-semibold text-slate-100 break-words">{stat.value}</p>
          </div>
        ))}
      </section>
    </>
  );
}

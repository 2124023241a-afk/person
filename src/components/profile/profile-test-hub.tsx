import Link from "next/link";
import { useI18n, useLang } from "@/lib/i18n";
import { profileEn, profileJa, profileZh } from "@/lib/profile-strings";
import type { OverviewData } from "@/lib/profile-types";
import { funTypeLabel } from "@/lib/fun-labels";
import {
  Activity,
  ArrowRight,
  Brain,
  Compass,
  HeartHandshake,
  Ruler,
  UserRound,
  Zap,
} from "lucide-react";

const assessmentIcons: Record<string, React.ReactNode> = {
  bigFive: <UserRound className="w-4 h-4" />,
  multipleIntelligence: <Brain className="w-4 h-4" />,
  values: <Compass className="w-4 h-4" />,
  eq: <HeartHandshake className="w-4 h-4" />,
  capability: <Ruler className="w-4 h-4" />,
  cognitive: <Zap className="w-4 h-4" />,
};

const assessmentColors: Record<string, { bar: string; chip: string }> = {
  bigFive: { bar: "bg-indigo-500", chip: "text-indigo-400 border-indigo-500/25 bg-indigo-500/10" },
  multipleIntelligence: { bar: "bg-emerald-500", chip: "text-emerald-400 border-emerald-500/25 bg-emerald-500/10" },
  values: { bar: "bg-pink-500", chip: "text-pink-400 border-pink-500/25 bg-pink-500/10" },
  eq: { bar: "bg-cyan-500", chip: "text-cyan-400 border-cyan-500/25 bg-cyan-500/10" },
  capability: { bar: "bg-rose-500", chip: "text-rose-400 border-rose-500/25 bg-rose-500/10" },
  cognitive: { bar: "bg-amber-500", chip: "text-amber-400 border-amber-500/25 bg-amber-500/10" },
};

const conflictStyleLabel = (key: string, zhMode: boolean, jaMode: boolean) => {
  const labels: Record<string, { en: string; zh: string; ja: string }> = {
    competing: { en: "Competing", zh: "竞争", ja: "競争" },
    collaborating: { en: "Collaborating", zh: "协作", ja: "協働" },
    compromising: { en: "Compromising", zh: "折中", ja: "妥協" },
    avoiding: { en: "Avoiding", zh: "回避", ja: "回避" },
    accommodating: { en: "Accommodating", zh: "迁就", ja: "同調" },
  };
  const item = labels[key];
  return item ? (zhMode ? item.zh : jaMode ? item.ja : item.en) : key;
};

export default function ProfileTestHub({ data }: { data: OverviewData }) {
  const t = useI18n(profileZh, profileEn, profileJa);
  const { lang } = useLang();
  const jaMode = lang === "ja";
  const zhMode = t === profileZh;
  const extraDone = [Boolean(data.mbti), data.resilience.done, data.lifestyle.done].filter(Boolean).length;
  const labDone = [data.decision.done, data.sjt.done, data.cognitiveLab.done, data.criticalThinking.done, data.nBack.done, data.processingSpeed.done, data.taskSwitching.done].filter(Boolean).length;
  const archiveDone = [data.wellbeing.done, data.interpersonal.done, data.risk.done, data.disc.done, data.financial.done, data.jungian.done].filter(Boolean).length;
  const funDone = [data.chronotype.done, data.brainDominance.done, data.learningStyle.done].filter(Boolean).length;
  const coreDone = data.assessments.filter((a) => a.done).length;
  const totalDone = coreDone + labDone + archiveDone + extraDone + funDone + (data.characterStrengths.done ? 1 : 0);
  const labCards = [
    { name: t.decisionName, done: data.decision.done, metric: data.decision.done ? `${Math.round(data.decision.decisionIndex)}/100` : "", href: data.decision.done ? "/report/decision/latest" : "/assessment/decision", cta: data.decision.done ? t.decisionCta : t.decisionCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
    { name: t.sjtName, done: data.sjt.done, metric: data.sjt.done ? `${Math.round(data.sjt.overallScore)}%` : "", href: data.sjt.done ? "/report/sjt/latest" : "/assessment/sjt", cta: data.sjt.done ? t.sjtCta : t.sjtCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
    { name: t.labName, done: data.cognitiveLab.done, metric: data.cognitiveLab.done ? `${Math.round(data.cognitiveLab.overallScore)}/100` : "", href: data.cognitiveLab.done ? "/report/cognitive-lab/latest" : "/assessment/cognitive-lab", cta: data.cognitiveLab.done ? t.labCta : t.labCtaStart, accent: "border-cyan-500/20 bg-cyan-500/5" },
    { name: t.nBackName, done: data.nBack.done, metric: data.nBack.done ? `${Math.round(data.nBack.score)}/100` : "", href: data.nBack.done ? "/report/n-back/latest" : "/assessment/n-back", cta: data.nBack.done ? t.labCta : t.labCtaStart, accent: "border-cyan-500/20 bg-cyan-500/5" },
    { name: t.processingSpeedName, done: data.processingSpeed.done, metric: data.processingSpeed.done ? `${Math.round(data.processingSpeed.score)}/100` : "", href: data.processingSpeed.done ? "/report/processing-speed/latest" : "/assessment/processing-speed", cta: data.processingSpeed.done ? t.labCta : t.labCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
    { name: t.taskSwitchingName, done: data.taskSwitching.done, metric: data.taskSwitching.done ? `${Math.round(data.taskSwitching.score)}/100` : "", href: data.taskSwitching.done ? "/report/task-switching/latest" : "/assessment/task-switching", cta: data.taskSwitching.done ? t.labCta : t.labCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
    { name: t.criticalThinkingName, done: data.criticalThinking.done, metric: data.criticalThinking.done ? `${Math.round(data.criticalThinking.overallScore)}/100` : "", href: data.criticalThinking.done ? "/report/critical-thinking/latest" : "/assessment/critical-thinking", cta: data.criticalThinking.done ? t.labCta : t.labCtaStart, accent: "border-indigo-500/20 bg-indigo-500/5" },
  ];
  const archiveCards = [
    { name: t.mbtiTitle, done: Boolean(data.mbti), metric: data.mbti?.type || "", href: data.mbti ? "/report/mbti/latest" : "/assessment/mbti", cta: data.mbti ? t.mbtiCta : t.notDone, accent: "border-purple-500/20 bg-purple-500/5" },
    { name: t.resilienceTitle, done: data.resilience.done, metric: data.resilience.done ? `${Math.round((data.resilience.growthMindset || 3) * 20)}%` : "", href: data.resilience.done ? "/report/resilience/latest" : "/assessment/resilience", cta: data.resilience.done ? t.resilienceCta : t.resilienceCtaStart, accent: "border-emerald-500/20 bg-emerald-500/5" },
    { name: t.lifestyleTitle, done: data.lifestyle.done, metric: data.lifestyle.done ? `${Math.round(data.lifestyle.energyIndex)}/100` : "", href: data.lifestyle.done ? "/report/lifestyle/latest" : "/assessment/lifestyle", cta: data.lifestyle.done ? t.lifestyleCta : t.lifestyleCtaStart, accent: "border-sky-500/20 bg-sky-500/5" },
    { name: t.financialTitle, done: data.financial.done, metric: data.financial.done ? `${Math.round(data.financial.financialHealthIndex)}/100` : "", href: data.financial.done ? "/report/financial/latest" : "/assessment/financial", cta: data.financial.done ? t.financialCta : t.financialCtaStart, accent: "border-emerald-500/20 bg-emerald-500/5" },
    { name: t.wellbeingName, done: data.wellbeing.done, metric: data.wellbeing.done ? `${Math.round(data.wellbeing.wellbeingIndex)}/100` : "", href: data.wellbeing.done ? "/report/wellbeing/latest" : "/assessment/wellbeing", cta: data.wellbeing.done ? t.wellbeingCta : t.wellbeingCtaStart, accent: "border-rose-500/20 bg-rose-500/5" },
    { name: t.interpersonalName, done: data.interpersonal.done, metric: data.interpersonal.done ? conflictStyleLabel(data.interpersonal.dominantStyle, zhMode, jaMode) : "", href: data.interpersonal.done ? "/report/interpersonal/latest" : "/assessment/interpersonal", cta: data.interpersonal.done ? t.interpersonalCta : t.interpersonalCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
    { name: t.riskName, done: data.risk.done, metric: data.risk.done ? `${Math.round(data.risk.overallScore)}/100` : "", href: data.risk.done ? "/report/risk/latest" : "/assessment/risk", cta: data.risk.done ? t.riskCta : t.riskCtaStart, accent: "border-orange-500/20 bg-orange-500/5" },
    { name: t.discName, done: data.disc.done, metric: data.disc.done ? data.disc.dominant : "", href: data.disc.done ? "/report/disc/latest" : "/assessment/disc", cta: data.disc.done ? t.labCta : t.labCtaStart, accent: "border-rose-500/20 bg-rose-500/5" },
    { name: t.characterTitle, done: data.characterStrengths.done, metric: data.characterStrengths.done ? (zhMode ? data.characterStrengths.top[0]?.labelZh : jaMode ? data.characterStrengths.top[0]?.labelJa : data.characterStrengths.top[0]?.labelEn) || "" : "", href: data.characterStrengths.done ? "/report/character-strengths/latest" : "/assessment/character-strengths", cta: data.characterStrengths.done ? t.characterCta : t.characterCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
    { name: t.jungianName, done: data.jungian.done, metric: data.jungian.done ? data.jungian.dominant : "", href: data.jungian.done ? "/report/jungian/latest" : "/assessment/jungian", cta: data.jungian.done ? t.characterCta : t.characterCtaStart, accent: "border-violet-500/20 bg-violet-500/5" },
  ];
  const funCards = [
    { name: t.chronotypeName, done: data.chronotype.done, metric: data.chronotype.done ? funTypeLabel("chronotype", data.chronotype.type, lang) : "", href: data.chronotype.done ? "/report/chronotype/latest" : "/assessment/chronotype", cta: data.chronotype.done ? t.chronotypeCta : t.chronotypeCtaStart, accent: "border-amber-500/20 bg-amber-500/5" },
    { name: t.brainName, done: data.brainDominance.done, metric: data.brainDominance.done ? funTypeLabel("brain", data.brainDominance.type, lang) : "", href: data.brainDominance.done ? "/report/brain-dominance/latest" : "/assessment/brain-dominance", cta: data.brainDominance.done ? t.brainCta : t.brainCtaStart, accent: "border-purple-500/20 bg-purple-500/5" },
    { name: t.learningName, done: data.learningStyle.done, metric: data.learningStyle.done ? funTypeLabel("learning", data.learningStyle.type, lang) : "", href: data.learningStyle.done ? "/report/learning-style/latest" : "/assessment/learning-style", cta: data.learningStyle.done ? t.learningCta : t.learningCtaStart, accent: "border-teal-500/20 bg-teal-500/5" },
  ];

  return (
    <section className="mb-8">
      <div className="mq-section-head">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 shrink-0" />
        <Compass className="w-4 h-4 text-indigo-400" />
        <h2 className="text-sm font-semibold">{t.testHubTitle}</h2>
        <span className="mq-eyebrow">{totalDone}/18</span>
      </div>
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <p className="mq-eyebrow">{t.tabCore}</p>
            <span className="text-[10px] text-slate-600 ml-auto">{coreDone}/6</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {data.assessments.map((a) => {
              const color = assessmentColors[a.key] || assessmentColors.bigFive;
              return (
                <Link key={a.key} href={a.href} className="mq-surface mq-surface-hover rounded-2xl p-4">
                  <div className={"w-9 h-9 rounded-xl flex items-center justify-center mb-3 " + color.chip}>{assessmentIcons[a.key] || <Activity className="w-4 h-4" />}</div>
                  <p className="text-xs font-semibold mb-0.5">{zhMode ? a.labelZh : a.labelEn}</p>
                  <div className="h-1.5 bg-navy-850/50 rounded-full overflow-hidden mb-2">
                    <div className={"h-full rounded-full " + color.bar} style={{ width: (a.done ? a.score : 0) + "%" }} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={"text-[10px] font-mono " + (a.done ? "text-slate-200" : "text-slate-600")}>{a.done ? Math.round(a.score) + "%" : t.notDone}</span>
                    {a.done && a.trend !== null && (
                      <span className={"text-[10px] font-mono " + (a.trend >= 0 ? "text-emerald-400" : "text-red-400")}>{a.trend >= 0 ? "+" : ""}{a.trend}</span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <p className="mq-eyebrow">{t.tabLab}</p>
            <span className="text-[10px] text-slate-600 ml-auto">{labDone}/6</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {labCards.map((card) => (
              <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                <p className={"text-lg font-bold mb-1 " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <p className="mq-eyebrow">{t.tabArchive}</p>
            <span className="text-[10px] text-slate-600 ml-auto">{extraDone + archiveDone}/8</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {archiveCards.map((card) => (
              <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                <p className={"text-lg font-bold mb-1 break-words " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <p className="mq-eyebrow">{t.tabFun}</p>
            <span className="text-[10px] text-slate-600 ml-auto">{funDone}/3</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {funCards.map((card) => (
              <Link key={card.name} href={card.href} className={"mq-surface mq-surface-hover rounded-xl p-4 " + (card.done ? card.accent : "border-dashed")}>
                <p className={"text-xs font-medium leading-snug break-words mb-2 " + (card.done ? "text-slate-200" : "text-slate-500")}>{card.name}</p>
                <p className={"text-sm font-semibold mb-1 break-words " + (card.done ? "text-slate-100" : "text-slate-600")}>{card.done ? card.metric : t.notDone}</p>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">{card.cta}<ArrowRight className="w-3 h-3" /></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

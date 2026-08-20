import { db } from "./db.ts";
import type {
  BrainDominanceRecord,
  CharacterStrengthsRecord,
  ChronotypeRecord,
  CognitiveLabRecord,
  CoachWeeklyReportRecord,
  CourseProgressRecord,
  CriticalThinkingRecord,
  DecisionRecord,
  DiscRecord,
  FinancialRecord,
  GrowthGoalRecord,
  InterpersonalRecord,
  LearningStyleRecord,
  LifestyleRecord,
  RiskRecord,
  SjtRecord,
  WellbeingRecord,
} from "./db.ts";
import { buildIntegratedInput } from "./report-input.ts";
import { computeJobFit, type JobFitReport, type RoleFit, type TraitInsight } from "./job-fit.ts";
import { COURSE_LIBRARY, recommendCourses, type CourseRecommendation } from "./courses.ts";
import { getResilienceGrowth, type ResilienceInsight } from "./resilience-report.ts";
import {
  getCharacterStrengthsGrowth,
  getCharacterStrengthsInsights,
  type CharacterStrengthsInsight,
} from "./character-strengths-report.ts";
import { buildPersonalPlan, type PersonalPlan, type PlanAction, type PlanPhase } from "./plan.ts";
import type { CoachContext, CoachHistoryMessage } from "./coach-llm.ts";

export type CoachLang = "zh" | "en" | "ja";

export interface CoachState {
  question: string;
  lang: CoachLang;
  report: JobFitReport;
  courses: CourseRecommendation[];
  resilienceGrowth: ResilienceInsight | null;
  characterTop: CharacterStrengthsInsight[];
  characterGrowth: CharacterStrengthsInsight[];
  activeGoals: GrowthGoalRecord[];
  inProgressCourse: CourseProgressRecord | null;
  courseProgress: CourseProgressRecord[];
  courseById: Map<string, CourseRecommendation>;
  streak: number;
  weeklyReports: CoachWeeklyReportRecord[];
  history: CoachHistoryMessage[];
  lastReview: {
    wentWell: string;
    blockers: string;
    nextFocus: string;
    createdAt: string;
  } | null;
  daysSinceReview: number | null;
  plan: PersonalPlan;
  firstPhase: PlanPhase | null;
  nextAction: PlanAction | null;
  doneCount: number;
  totalCount: number;
  strength: TraitInsight | undefined;
  gap: TraitInsight | undefined;
  topRole: RoleFit | null;
  topCourse: CourseRecommendation | undefined;
  lifestyle: LifestyleRecord | null;
  financial: FinancialRecord | null;
  wellbeing: WellbeingRecord | null;
  interpersonal: InterpersonalRecord | null;
  decision: DecisionRecord | null;
  sjt: SjtRecord | null;
  cognitiveLab: CognitiveLabRecord | null;
  risk: RiskRecord | null;
  criticalThinking: CriticalThinkingRecord | null;
  disc: DiscRecord | null;
  chronotype: ChronotypeRecord | null;
  brainDominance: BrainDominanceRecord | null;
  learningStyle: LearningStyleRecord | null;
  characterStrengths: CharacterStrengthsRecord | null;
  styleZh: Record<string, string>;
  styleJa: Record<string, string>;
  typeJa: Record<string, string>;
}

export function loadCoachState(sessionId: string, question: string, lang: CoachLang): CoachState {
  const report = computeJobFit(buildIntegratedInput(sessionId));
  const courses = recommendCourses(report);
  const resilience = db.resilience.findLatest(sessionId);
  const lifestyle = db.lifestyle.findLatest(sessionId);
  const financial = db.financial.findLatest(sessionId);
  const wellbeing = db.wellbeing.findLatest(sessionId);
  const interpersonal = db.interpersonal.findLatest(sessionId);
  const decision = db.decision.findLatest(sessionId);
  const sjt = db.sjt.findLatest(sessionId);
  const cognitiveLab = db.cognitiveLab.findLatest(sessionId);
  const risk = db.risk.findLatest(sessionId);
  const criticalThinking = db.criticalThinking.findLatest(sessionId);
  const disc = db.disc.findLatest(sessionId);
  const chronotype = db.chronotype.findLatest(sessionId);
  const brainDominance = db.brainDominance.findLatest(sessionId);
  const learningStyle = db.learningStyle.findLatest(sessionId);
  const characterStrengths = db.characterStrengths.findLatest(sessionId);
  const goals = db.growthGoals.list(sessionId);
  const progress = db.courseProgress.list(sessionId);
  const streak = db.growthActivities.streak(sessionId);
  const weeklyReports = db.coachWeeklyReports.list(sessionId, 8);
  const activeGoals = goals.filter((g) => g.status === "active");
  const inProgressCourse = progress.find((p) => p.status === "in-progress") ?? null;
  const history = db.coachMessages.list(sessionId, 12).map(({ role, content }) => ({ role, content }));
  const reviewRecord = db.growthReviews.list(sessionId)[0] || null;
  const lastReview = reviewRecord
    ? {
        wentWell: reviewRecord.wentWell,
        blockers: reviewRecord.blockers,
        nextFocus: reviewRecord.nextFocus,
        createdAt: reviewRecord.createdAt,
      }
    : null;
  const daysSinceReview = lastReview
    ? Math.max(0, Math.floor((Date.now() - new Date(lastReview.createdAt).getTime()) / 86400000))
    : null;
  const plan = buildPersonalPlan({
    report,
    courses,
    nextLesson: null,
    hasActiveGoal: activeGoals.length > 0,
    reviewDue: daysSinceReview === null || daysSinceReview >= 7,
    gap: report.profileGaps[0] ?? null,
  });
  const firstPhase = plan.phases[0];
  const nextAction = firstPhase?.actions[0] ?? null;
  const courseById = new Map(courses.map((c) => [c.id, c]));
  const resilienceGrowth = resilience
    ? getResilienceGrowth({
        growthMindset: resilience.growthMindset,
        learningAgility: resilience.learningAgility,
        resilience: resilience.resilience,
        perseverance: resilience.perseverance,
      }, 1)[0]
    : null;
  const characterTop = characterStrengths
    ? getCharacterStrengthsInsights(characterStrengths as unknown as Record<string, number>, 3)
    : [];
  const characterGrowth = characterStrengths
    ? getCharacterStrengthsGrowth(characterStrengths as unknown as Record<string, number>, 2)
    : [];
  const styleZh: Record<string, string> = {
    competing: "竞争",
    collaborating: "协作",
    compromising: "折中",
    avoiding: "回避",
    accommodating: "迁就",
  };
  const styleJa: Record<string, string> = {
    competing: "競争",
    collaborating: "協調",
    compromising: "妥協",
    avoiding: "回避",
    accommodating: "迎合",
  };
  const typeJa: Record<string, string> = {
    morning: "朝型",
    intermediate: "中間型",
    evening: "夜型",
    left: "左脳優位",
    right: "右脳優位",
    balanced: "バランス型",
    visual: "視覚型",
    auditory: "聴覚型",
    kinesthetic: "運動感覚型",
    mixed: "ミックス型",
  };

  return {
    question,
    lang,
    report,
    courses,
    resilienceGrowth,
    characterTop,
    characterGrowth,
    activeGoals,
    inProgressCourse,
    courseProgress: progress,
    courseById,
    streak,
    weeklyReports,
    history,
    lastReview,
    daysSinceReview,
    plan,
    firstPhase,
    nextAction,
    doneCount: db.planActions.list(sessionId).filter((p) => p.done).length,
    totalCount: plan.phases.reduce((sum, phase) => sum + phase.actions.length, 0),
    strength: report.profileStrengths[0],
    gap: report.profileGaps[0],
    topRole: report.roles[0],
    topCourse: courses[0],
    lifestyle,
    financial,
    wellbeing,
    interpersonal,
    decision,
    sjt,
    cognitiveLab,
    risk,
    criticalThinking,
    disc,
    chronotype,
    brainDominance,
    learningStyle,
    characterStrengths,
    styleZh,
    styleJa,
    typeJa,
  };
}

export function buildCoachContext(state: CoachState): CoachContext {
  return {
    question: state.question,
    lang: state.lang,
    history: state.history,
    plan: state.firstPhase && state.nextAction
      ? {
          phaseTitleEn: state.firstPhase.titleEn,
          phaseTitleZh: state.firstPhase.titleZh,
          nextActionEn: state.nextAction.titleEn,
          nextActionZh: state.nextAction.titleZh,
          doneCount: state.doneCount,
          totalCount: state.totalCount,
        }
      : null,
    lastReview: state.lastReview
      ? {
          wentWell: state.lastReview.wentWell,
          blockers: state.lastReview.blockers,
          nextFocus: state.lastReview.nextFocus,
          daysSince: state.daysSinceReview,
        }
      : null,
    weeklyReports: state.weeklyReports.slice(0, 3).map((report) => ({
      weekStart: report.weekStart,
      summaryEn: report.content.summary.en,
      summaryZh: report.content.summary.zh,
      focusEn: report.content.focus.en,
      focusZh: report.content.focus.zh,
      activeDays: report.stats.activeDays,
      goalsDone: report.stats.goalsDone,
      lessonsDone: report.stats.lessonsDone,
      coursesDone: report.stats.coursesDone,
      planDone: report.stats.planDone,
      planTotal: report.stats.planTotal,
    })),
    completion: state.report.completion,
    streak: state.streak,
    strengths: state.report.profileStrengths.slice(0, 3).map((s) => s.labelEn),
    gaps: state.report.profileGaps.slice(0, 3).map((s) => s.labelEn),
    topRole: state.topRole
      ? {
          nameEn: state.topRole.role.nameEn,
          nameZh: state.topRole.role.nameZh,
          fitScore: state.topRole.fitScore,
          directionsEn: state.topRole.role.directionsEn,
          directionsZh: state.topRole.role.directionsZh,
        }
      : null,
    courses: state.courses.slice(0, 5).map((c) => ({ titleEn: c.titleEn, titleZh: c.titleZh })),
    courseRatings: state.courseProgress
      .filter((p) => p.baselineRating != null || p.outcomeRating != null)
      .map((p) => {
        const course = COURSE_LIBRARY.find((c) => c.id === p.courseId);
        return {
          courseId: p.courseId,
          titleEn: course?.titleEn || p.courseId,
          titleZh: course?.titleZh || p.courseId,
          baselineRating: p.baselineRating,
          outcomeRating: p.outcomeRating,
        };
      })
      .slice(0, 5),
    activeGoals: state.activeGoals.map((g) => g.title),
    inProgressCourse:
      state.inProgressCourse && state.courseById.has(state.inProgressCourse.courseId)
        ? {
            titleEn: state.courseById.get(state.inProgressCourse.courseId)?.titleEn ?? "",
            titleZh: state.courseById.get(state.inProgressCourse.courseId)?.titleZh ?? "",
          }
        : null,
    resilience: state.resilienceGrowth
      ? {
          titleEn: state.resilienceGrowth.titleEn,
          titleZh: state.resilienceGrowth.titleZh,
          actionsEn: state.resilienceGrowth.actionsEn,
          actionsZh: state.resilienceGrowth.actionsZh,
        }
      : null,
    lifestyle: state.lifestyle
      ? {
          energyIndex: state.lifestyle.energyIndex,
          sleepScore: state.lifestyle.sleepScore,
          activityScore: state.lifestyle.activityScore,
          recoveryScore: state.lifestyle.recoveryScore,
          loadScore: state.lifestyle.loadScore,
          sleepHours: state.lifestyle.sleepHours,
          sedentaryHours: state.lifestyle.sedentaryHours,
        }
      : null,
    financial: state.financial
      ? {
          financialHealthIndex: state.financial.financialHealthIndex,
          bufferScore: state.financial.bufferScore,
          cashflowScore: state.financial.cashflowScore,
          protectionScore: state.financial.protectionScore,
          progressScore: state.financial.progressScore,
          emergencyFundMonths: state.financial.emergencyFundMonths,
          savingsRatePercent: state.financial.savingsRatePercent,
          debtToIncomePercent: state.financial.debtToIncomePercent,
        }
      : null,
    wellbeing: state.wellbeing
      ? {
          wellbeingIndex: state.wellbeing.wellbeingIndex,
          stressScore: state.wellbeing.stressScore,
          satisfactionScore: state.wellbeing.satisfactionScore,
          meaningScore: state.wellbeing.meaningScore,
          emotionalBalance: state.wellbeing.emotionalBalance,
        }
      : null,
    interpersonal: state.interpersonal
      ? {
          empathyBalance: state.interpersonal.empathyBalance,
          dominantStyle: state.interpersonal.dominantStyle,
          empathyPersonalDistress: state.interpersonal.empathyPersonalDistress,
        }
      : null,
    decision: state.decision
      ? {
          decisionIndex: state.decision.decisionIndex,
          accuracy: state.decision.accuracy,
          calibrationScore: state.decision.calibrationScore,
          overconfidence: state.decision.overconfidence,
          timePreferenceScore: state.decision.timePreferenceScore,
        }
      : null,
    sjt: state.sjt ? { overallScore: state.sjt.overallScore } : null,
    cognitiveLab: state.cognitiveLab
      ? {
          overallScore: state.cognitiveLab.overallScore,
          stroopScore: state.cognitiveLab.stroopScore,
          sartScore: state.cognitiveLab.sartScore,
          reasoningScore: state.cognitiveLab.reasoningScore,
        }
      : null,
    risk: state.risk
      ? {
          overallScore: state.risk.overallScore,
          financialScore: state.risk.financialScore,
          healthScore: state.risk.healthScore,
          recreationalScore: state.risk.recreationalScore,
          socialScore: state.risk.socialScore,
          ethicalScore: state.risk.ethicalScore,
        }
      : null,
    criticalThinking: state.criticalThinking
      ? {
          overallScore: state.criticalThinking.overallScore,
          assumptions: state.criticalThinking.assumptions,
          deductions: state.criticalThinking.deductions,
          inferences: state.criticalThinking.inferences,
          arguments: state.criticalThinking.arguments,
        }
      : null,
    disc: state.disc
      ? {
          dominant: state.disc.dominant,
          secondary: state.disc.secondary,
          balance: state.disc.balance,
          d: state.disc.d,
          i: state.disc.i,
          s: state.disc.s,
          c: state.disc.c,
        }
      : null,
    chronotype: state.chronotype
      ? {
          type: state.chronotype.type,
          score: state.chronotype.score,
        }
      : null,
    brainDominance: state.brainDominance
      ? {
          type: state.brainDominance.type,
          leftScore: state.brainDominance.leftScore,
          rightScore: state.brainDominance.rightScore,
        }
      : null,
    learningStyle: state.learningStyle
      ? {
          type: state.learningStyle.type,
          visualScore: state.learningStyle.visualScore,
          auditoryScore: state.learningStyle.auditoryScore,
          kinestheticScore: state.learningStyle.kinestheticScore,
        }
      : null,
    characterStrengths: state.characterStrengths
      ? {
          top: state.characterTop.map((s) => ({ labelEn: s.labelEn, labelZh: s.labelZh, labelJa: s.labelJa, score: s.score })),
          growth: state.characterGrowth.map((s) => ({ labelEn: s.labelEn, labelZh: s.labelZh, labelJa: s.labelJa, score: s.score })),
        }
      : null,
  };
}

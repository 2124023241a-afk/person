import { getSession } from "@/lib/auth";
import { db, effectivePlan } from "@/lib/db";
import { buildIntegratedInput } from "@/lib/report-input";
import { buildIntegratedReport } from "@/lib/integrated";
import { CAREER_ROLES, computeJobFit } from "@/lib/job-fit";
import { avgPct, summarizeScore } from "@/lib/overview";
import { computeStreak } from "@/lib/growth";
import { getCourseContent } from "@/lib/course-content";
import { COURSE_LIBRARY } from "@/lib/courses";
import { collectCourseReviewsDue } from "@/lib/spaced-review";
import { getCharacterStrengthsInsights } from "@/lib/character-strengths-report";
import { buildBadges } from "@/lib/badges";
import { NextResponse } from "next/server";

export async function GET() {
  // Goal journey payload refresh
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const effective = effectivePlan(user);
  const input = buildIntegratedInput(session.id);
  const integrated = buildIntegratedReport(input);
  const jobFit = computeJobFit(input);

  const bfAll = db.bigFive.findAll(session.id);
  const miAll = db.mi.findAll(session.id);
  const valuesAll = db.values.findAll(session.id);
  const eqAll = db.eq.findAll(session.id);
  const capAll = db.capability.findAll(session.id);
  const cogAll = db.cognitive.findAll(session.id);
  const mbti = db.mbti.findAll(session.id)[0] || null;
  const resilienceLatest = db.resilience.findLatest(session.id);
  const lifestyleLatest = db.lifestyle.findLatest(session.id);
  const financialLatest = db.financial.findLatest(session.id);
  const decisionLatest = db.decision.findLatest(session.id);
  const sjtLatest = db.sjt.findLatest(session.id);
  const criticalThinkingLatest = db.criticalThinking.findLatest(session.id);
  const discLatest = db.disc.findLatest(session.id);
  const wellbeingLatest = db.wellbeing.findLatest(session.id);
  const interpersonalLatest = db.interpersonal.findLatest(session.id);
  const riskLatest = db.risk.findLatest(session.id);
  const cognitiveLabLatest = db.cognitiveLab.findLatest(session.id);
  const nBackLatest = db.nBack.findLatest(session.id);
  const processingSpeedLatest = db.processingSpeed.findLatest(session.id);
  const taskSwitchingLatest = db.taskSwitching.findLatest(session.id);
  const jungianLatest = db.jungianCognitive.findLatest(session.id);
  const chronotypeLatest = db.chronotype.findLatest(session.id);
  const brainDominanceLatest = db.brainDominance.findLatest(session.id);
  const learningStyleLatest = db.learningStyle.findLatest(session.id);
  const characterStrengthsLatest = db.characterStrengths.findLatest(session.id);
  const progress = db.courseProgress.list(session.id);
  const courseReviewsDue = collectCourseReviewsDue(db.courseLessonProgress.listAll(session.id), (courseId, lessonId) => {
    const course = COURSE_LIBRARY.find((c) => c.id === courseId);
    const lesson = getCourseContent(courseId)?.lessons.find((l) => l.id === lessonId);
    if (!course || !lesson) return null;
    return {
      courseTitleEn: course.titleEn,
      courseTitleZh: course.titleZh,
      lessonTitleEn: lesson.titleEn,
      lessonTitleZh: lesson.titleZh,
    };
  });
  const reviews = db.growthReviews.list(session.id);
  const activityDays = db.growthActivities.days(session.id);
  const streak = computeStreak(activityDays);
  const share = db.shareProfiles.findByUser(session.id);
  const goalRoleKey = user?.goalRoleKey ?? null;
  const goal = goalRoleKey
    ? (() => {
        const fit = jobFit.roles.find((r) => r.role.key === goalRoleKey);
        const role = CAREER_ROLES.find((r) => r.key === goalRoleKey);
        if (!role) return null;
        return {
          roleKey: role.key,
          nameEn: role.nameEn,
          nameZh: role.nameZh,
          fitScore: fit ? fit.fitScore : null,
          coverage: fit ? fit.coverage : 0,
        };
      })()
    : null;
  const badgeResult = buildBadges({
    nBackScore: nBackLatest?.score ?? null,
    processingSpeedScore: processingSpeedLatest?.score ?? null,
    taskSwitchingScore: taskSwitchingLatest?.score ?? null,
    cognitiveLabScore: cognitiveLabLatest?.overallScore ?? null,
    criticalThinkingScore: criticalThinkingLatest?.overallScore ?? null,
    decisionScore: decisionLatest?.decisionIndex ?? null,
    coreDone: integrated.completion,
  });

  const bfScore = (r: Record<string, number>) => avgPct([r.openness, r.conscientiousness, r.extraversion, r.agreeableness, r.neuroticism]);
  const miScore = (r: Record<string, number>) => avgPct([r.linguistic, r.logicalMathematical, r.spatial, r.musical, r.bodilyKinesthetic, r.interpersonal, r.intrapersonal, r.naturalistic]);
  const valuesScore = (r: Record<string, number>) => avgPct([r.selfDirection, r.stimulation, r.hedonism, r.achievement, r.power, r.security, r.conformity, r.tradition, r.benevolence, r.universalism]);
  const eqScore = (r: Record<string, number>) => avgPct([r.selfAwareness, r.emotionRegulation, r.empathy, r.communication, r.conflictResolution, r.collaboration]);
  const capScore = (r: Record<string, number>) => avgPct([r.strength, r.endurance, r.flexibility, r.coordination, r.vocabulary, r.expression, r.comprehension, r.planning, r.focus, r.collaboration, r.adaptability]);

  const rows = [
    { key: "bigFive", labelEn: "Big Five Personality", labelZh: "大五人格", labelJa: "ビッグファイブ", current: bfAll[0] ? bfScore(bfAll[0] as unknown as Record<string, number>) : null, previous: bfAll[1] ? bfScore(bfAll[1] as unknown as Record<string, number>) : null, href: "/report/big-five/latest" },
    { key: "multipleIntelligence", labelEn: "Multiple Intelligences", labelZh: "多元智能", labelJa: "多元知能", current: miAll[0] ? miScore(miAll[0] as unknown as Record<string, number>) : null, previous: miAll[1] ? miScore(miAll[1] as unknown as Record<string, number>) : null, href: "/report/multiple-intelligence/latest" },
    { key: "values", labelEn: "Values & Motivation", labelZh: "价值观与动机", labelJa: "価値観と動機", current: valuesAll[0] ? valuesScore(valuesAll[0] as unknown as Record<string, number>) : null, previous: valuesAll[1] ? valuesScore(valuesAll[1] as unknown as Record<string, number>) : null, href: "/report/values/latest" },
    { key: "eq", labelEn: "Emotional & Social", labelZh: "情绪与社交", labelJa: "感情と社会性", current: eqAll[0] ? eqScore(eqAll[0] as unknown as Record<string, number>) : null, previous: eqAll[1] ? eqScore(eqAll[1] as unknown as Record<string, number>) : null, href: "/report/eq/latest" },
    { key: "capability", labelEn: "Capability Profile", labelZh: "综合能力档案", labelJa: "総合能力プロフィール", current: capAll[0] ? capScore(capAll[0] as unknown as Record<string, number>) : null, previous: capAll[1] ? capScore(capAll[1] as unknown as Record<string, number>) : null, href: "/report/capability/latest" },
    { key: "cognitive", labelEn: "Cognitive Ability", labelZh: "认知能力", labelJa: "認知能力", current: cogAll[0] ? (cogAll[0].overallScore || 0) : null, previous: cogAll[1] ? (cogAll[1].overallScore || 0) : null, href: "/report/cognitive/latest" },
  ];

  const assessments = rows.map((row) => {
    if (row.current === null) {
      return { key: row.key, labelEn: row.labelEn, labelZh: row.labelZh, labelJa: row.labelJa, done: false, score: 0, trend: null, level: "low" as const, href: row.href };
    }
    return { key: row.key, labelEn: row.labelEn, labelZh: row.labelZh, labelJa: row.labelJa, done: true, ...summarizeScore(row.current, row.previous), href: row.href };
  });

  const nextMissingAssessment = assessments.find((a) => !a.done);
  const lastReview = reviews[0] || null;
  const reviewDays = lastReview ? Math.max(0, Math.floor((Date.now() - new Date(lastReview.createdAt).getTime()) / 86400000)) : -1;
  let nextLesson: { courseId: string; courseTitleEn: string; courseTitleZh: string; lessonTitleEn: string; lessonTitleZh: string } | null = null;
  for (const item of progress) {
    if (item.status === "done") continue;
    const content = getCourseContent(item.courseId);
    if (!content) continue;
    const completedIds = db.courseLessonProgress.list(session.id, item.courseId)
      .filter((p) => p.completed)
      .map((p) => p.lessonId);
    const next = content.lessons.find((lesson) => !completedIds.includes(lesson.id));
    if (next) {
      const course = COURSE_LIBRARY.find((c) => c.id === item.courseId);
      nextLesson = {
        courseId: item.courseId,
        courseTitleEn: course?.titleEn || item.courseId,
        courseTitleZh: course?.titleZh || item.courseId,
        lessonTitleEn: next.titleEn,
        lessonTitleZh: next.titleZh,
      };
      break;
    }
  }

  return NextResponse.json({
    user: { name: user?.name || session.name, email: session.email, plan: effective.plan, isTrial: effective.trial, trialEndsAt: user?.trialEndsAt ?? null, stripeStatus: user?.stripeStatus ?? null },
    goal,
    badges: badgeResult,
    normsOptIn: Boolean(user?.normsOptIn),
    normsContributors: db.users.countNormsOptIn(),
    completion: { sixDone: integrated.completion, mbtiDone: Boolean(mbti) },
    overallScore: integrated.overallScore,
    pillars: integrated.pillars.map((p) => ({ key: p.key, score: p.available ? p.score : 0, available: p.available })),
    assessments,
    mbti: mbti ? { type: mbti.type } : null,
    resilience: resilienceLatest
      ? {
          done: true,
          growthMindset: resilienceLatest.growthMindset,
          learningAgility: resilienceLatest.learningAgility,
          resilience: resilienceLatest.resilience,
          perseverance: resilienceLatest.perseverance,
        }
      : { done: false, growthMindset: 0, learningAgility: 0, resilience: 0, perseverance: 0 },
    lifestyle: lifestyleLatest
      ? {
          done: true,
          energyIndex: lifestyleLatest.energyIndex,
          sleepScore: lifestyleLatest.sleepScore,
          activityScore: lifestyleLatest.activityScore,
          recoveryScore: lifestyleLatest.recoveryScore,
          loadScore: lifestyleLatest.loadScore,
        }
      : { done: false, energyIndex: 0, sleepScore: 0, activityScore: 0, recoveryScore: 0, loadScore: 0 },
    financial: financialLatest
      ? {
          done: true,
          financialHealthIndex: financialLatest.financialHealthIndex,
          bufferScore: financialLatest.bufferScore,
          cashflowScore: financialLatest.cashflowScore,
          protectionScore: financialLatest.protectionScore,
          progressScore: financialLatest.progressScore,
        }
      : { done: false, financialHealthIndex: 0, bufferScore: 0, cashflowScore: 0, protectionScore: 0, progressScore: 0 },
    decision: decisionLatest
      ? {
          done: true,
          decisionIndex: decisionLatest.decisionIndex,
          accuracy: decisionLatest.accuracy,
          calibrationScore: decisionLatest.calibrationScore,
          timePreferenceScore: decisionLatest.timePreferenceScore,
        }
      : { done: false, decisionIndex: 0, accuracy: 0, calibrationScore: 0, timePreferenceScore: 0 },
    sjt: sjtLatest
      ? { done: true, overallScore: sjtLatest.overallScore }
      : { done: false, overallScore: 0 },
    criticalThinking: criticalThinkingLatest
      ? { done: true, overallScore: criticalThinkingLatest.overallScore }
      : { done: false, overallScore: 0 },
    disc: discLatest
      ? { done: true, dominant: discLatest.dominant, d: discLatest.d, i: discLatest.i, s: discLatest.s, c: discLatest.c, balance: discLatest.balance }
      : { done: false, dominant: "", d: 0, i: 0, s: 0, c: 0, balance: 0 },
    wellbeing: wellbeingLatest
      ? {
          done: true,
          wellbeingIndex: wellbeingLatest.wellbeingIndex,
          stressScore: wellbeingLatest.stressScore,
          satisfactionScore: wellbeingLatest.satisfactionScore,
          meaningScore: wellbeingLatest.meaningScore,
          emotionalBalance: wellbeingLatest.emotionalBalance,
        }
      : { done: false, wellbeingIndex: 0, stressScore: 0, satisfactionScore: 0, meaningScore: 0, emotionalBalance: 0 },
    interpersonal: interpersonalLatest
      ? {
          done: true,
          empathyBalance: interpersonalLatest.empathyBalance,
          dominantStyle: interpersonalLatest.dominantStyle,
          styleBalance: interpersonalLatest.styleBalance,
        }
      : { done: false, empathyBalance: 0, dominantStyle: "", styleBalance: 0 },
    risk: riskLatest
      ? {
          done: true,
          overallScore: riskLatest.overallScore,
          financialScore: riskLatest.financialScore,
          healthScore: riskLatest.healthScore,
          socialScore: riskLatest.socialScore,
        }
      : { done: false, overallScore: 0, financialScore: 0, healthScore: 0, socialScore: 0 },
    cognitiveLab: cognitiveLabLatest
      ? { done: true, overallScore: cognitiveLabLatest.overallScore }
      : { done: false, overallScore: 0 },
    nBack: nBackLatest
      ? { done: true, score: nBackLatest.score, accuracy: nBackLatest.accuracy, dPrime: nBackLatest.dPrime }
      : { done: false, score: 0, accuracy: 0, dPrime: 0 },
    processingSpeed: processingSpeedLatest
      ? { done: true, score: processingSpeedLatest.score, accuracy: processingSpeedLatest.accuracy, consistencyScore: processingSpeedLatest.consistencyScore }
      : { done: false, score: 0, accuracy: 0, consistencyScore: 0 },
    taskSwitching: taskSwitchingLatest
      ? { done: true, score: taskSwitchingLatest.score, accuracy: taskSwitchingLatest.accuracy, switchCost: taskSwitchingLatest.switchCost, efficiencyScore: taskSwitchingLatest.efficiencyScore }
      : { done: false, score: 0, accuracy: 0, switchCost: 0, efficiencyScore: 0 },
    jungian: jungianLatest
      ? { done: true, dominant: jungianLatest.dominant, secondary: jungianLatest.secondary, blindSpot: jungianLatest.blindSpot, functionOrder: jungianLatest.functionOrder }
      : { done: false, dominant: "", secondary: "", blindSpot: "", functionOrder: "" },
    chronotype: chronotypeLatest
      ? { done: true, score: chronotypeLatest.score, type: chronotypeLatest.type }
      : { done: false, score: 0, type: "" },
    brainDominance: brainDominanceLatest
      ? { done: true, leftScore: brainDominanceLatest.leftScore, rightScore: brainDominanceLatest.rightScore, type: brainDominanceLatest.type }
      : { done: false, leftScore: 0, rightScore: 0, type: "" },
    learningStyle: learningStyleLatest
      ? { done: true, visualScore: learningStyleLatest.visualScore, auditoryScore: learningStyleLatest.auditoryScore, kinestheticScore: learningStyleLatest.kinestheticScore, type: learningStyleLatest.type }
      : { done: false, visualScore: 0, auditoryScore: 0, kinestheticScore: 0, type: "" },
    characterStrengths: characterStrengthsLatest
      ? {
          done: true,
          top: getCharacterStrengthsInsights(characterStrengthsLatest as unknown as Record<string, number>, 5).map((s) => ({
            key: s.key,
            labelEn: s.labelEn,
            labelZh: s.labelZh,
            labelJa: s.labelJa,
            score: s.score,
          })),
        }
      : { done: false, top: [] },
    decisionDone: !!decisionLatest,
    sjtDone: !!sjtLatest,
    wellbeingDone: !!wellbeingLatest,
    interpersonalDone: !!interpersonalLatest,
    riskDone: !!riskLatest,
    cognitiveLabDone: !!cognitiveLabLatest,
    processingSpeedDone: !!processingSpeedLatest,
    taskSwitchingDone: !!taskSwitchingLatest,
    chronotypeDone: !!chronotypeLatest,
    brainDominanceDone: !!brainDominanceLatest,
    learningStyleDone: !!learningStyleLatest,
    talent: jobFit.roles.slice(0, 3).map((r) => ({ key: r.role.key, nameEn: r.role.nameEn, nameZh: r.role.nameZh, fitScore: r.fitScore })),
    growth: {
      inProgress: progress.filter((p) => p.status === "in-progress").length,
      done: progress.filter((p) => p.status === "done").length,
      saved: progress.filter((p) => p.status === "saved").length,
    },
    today: {
      streak,
      reviewDue: reviewDays < 0 || reviewDays >= 7,
      reviewDaysAgo: Math.max(0, reviewDays),
      nextLesson,
      courseReviewsDue,
      nextAssessment: nextMissingAssessment
        ? { key: nextMissingAssessment.key, labelEn: nextMissingAssessment.labelEn, labelZh: nextMissingAssessment.labelZh, labelJa: nextMissingAssessment.labelJa }
        : null,
      allCoreDone: integrated.completion === 6,
    },
    shareActive: Boolean(share),
  });
}

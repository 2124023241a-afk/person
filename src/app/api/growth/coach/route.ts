import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { buildIntegratedInput } from "@/lib/report-input";
import { computeJobFit } from "@/lib/job-fit";
import { recommendCourses } from "@/lib/courses";
import { getResilienceGrowth } from "@/lib/resilience-report";
import { getCharacterStrengthsGrowth, getCharacterStrengthsInsights } from "@/lib/character-strengths-report";
import { callCoachLLM, getCoachLLMConfig, type CoachContext } from "@/lib/coach-llm";
import { buildPersonalPlan } from "@/lib/plan";
import { checkRateLimit } from "@/lib/rate-limit";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ conversation: db.coachMessages.list(session.id, 20) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const limit = checkRateLimit("coach-user:" + session.id, 40, 60 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many coach requests. Try again later." }, {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfter ?? 60) },
    });
  }

  const body = await req.json().catch(() => null);
  if (body?.clear === true) {
    db.coachMessages.clear(session.id);
    return NextResponse.json({ conversation: [], answer: null, suggestions: [] });
  }
  const question = typeof body?.question === "string" ? body.question.trim().slice(0, 200) : "";
  const lang = body?.lang === "en" ? "en" : body?.lang === "ja" ? "ja" : "zh";
  if (!question) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const report = computeJobFit(buildIntegratedInput(session.id));
  const courses = recommendCourses(report);
  const resilience = db.resilience.findLatest(session.id);
  const lifestyle = db.lifestyle.findLatest(session.id);
  const financial = db.financial.findLatest(session.id);
  const wellbeing = db.wellbeing.findLatest(session.id);
  const interpersonal = db.interpersonal.findLatest(session.id);
  const decision = db.decision.findLatest(session.id);
  const sjt = db.sjt.findLatest(session.id);
  const cognitiveLab = db.cognitiveLab.findLatest(session.id);
  const risk = db.risk.findLatest(session.id);
  const criticalThinking = db.criticalThinking.findLatest(session.id);
  const disc = db.disc.findLatest(session.id);
  const chronotype = db.chronotype.findLatest(session.id);
  const brainDominance = db.brainDominance.findLatest(session.id);
  const learningStyle = db.learningStyle.findLatest(session.id);
  const characterStrengths = db.characterStrengths.findLatest(session.id);
  const goals = db.growthGoals.list(session.id);
  const progress = db.courseProgress.list(session.id);
  const streak = db.growthActivities.streak(session.id);
  const activeGoals = goals.filter((g) => g.status === "active");
  const inProgressCourse = progress.find((p) => p.status === "in-progress");
  const history = db.coachMessages.list(session.id, 12);
  const lastReview = db.growthReviews.list(session.id)[0] || null;
  const daysSinceReview = lastReview ? Math.max(0, Math.floor((Date.now() - new Date(lastReview.createdAt).getTime()) / 86400000)) : null;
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
  const resilienceGrowth = resilience ? getResilienceGrowth({
    growthMindset: resilience.growthMindset,
    learningAgility: resilience.learningAgility,
    resilience: resilience.resilience,
    perseverance: resilience.perseverance,
  }, 1)[0] : null;

  const strength = report.profileStrengths[0];
  const gap = report.profileGaps[0];
  const topRole = report.roles[0];
  const topCourse = courses[0];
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

  const coachConfig = getCoachLLMConfig(process.env);
  const coachContext: CoachContext = {
    question,
    lang,
    history,
    plan: firstPhase && nextAction
      ? {
          phaseTitleEn: firstPhase.titleEn,
          phaseTitleZh: firstPhase.titleZh,
          nextActionEn: nextAction.titleEn,
          nextActionZh: nextAction.titleZh,
          doneCount: db.planActions.list(session.id).filter((p) => p.done).length,
          totalCount: plan.phases.reduce((sum, phase) => sum + phase.actions.length, 0),
        }
      : null,
    lastReview: lastReview
      ? {
          wentWell: lastReview.wentWell || null,
          blockers: lastReview.blockers || null,
          nextFocus: lastReview.nextFocus || null,
          daysSince: daysSinceReview,
        }
      : null,
    completion: report.completion,
    streak,
    strengths: report.profileStrengths.slice(0, 3).map((s) => s.labelEn),
    gaps: report.profileGaps.slice(0, 3).map((s) => s.labelEn),
    topRole: topRole
      ? {
          nameEn: topRole.role.nameEn,
          nameZh: topRole.role.nameZh,
          fitScore: topRole.fitScore,
          directionsEn: topRole.role.directionsEn,
          directionsZh: topRole.role.directionsZh,
        }
      : null,
    courses: courses.slice(0, 5).map((c) => ({ titleEn: c.titleEn, titleZh: c.titleZh })),
    activeGoals: activeGoals.map((g) => g.title),
    inProgressCourse:
      inProgressCourse && courseById.has(inProgressCourse.courseId)
        ? {
            titleEn: courseById.get(inProgressCourse.courseId)?.titleEn ?? "",
            titleZh: courseById.get(inProgressCourse.courseId)?.titleZh ?? "",
          }
        : null,
    resilience: resilienceGrowth
      ? {
          titleEn: resilienceGrowth.titleEn,
          titleZh: resilienceGrowth.titleZh,
          actionsEn: resilienceGrowth.actionsEn,
          actionsZh: resilienceGrowth.actionsZh,
        }
      : null,
    lifestyle: lifestyle
      ? {
          energyIndex: lifestyle.energyIndex,
          sleepScore: lifestyle.sleepScore,
          activityScore: lifestyle.activityScore,
          recoveryScore: lifestyle.recoveryScore,
          loadScore: lifestyle.loadScore,
          sleepHours: lifestyle.sleepHours,
          sedentaryHours: lifestyle.sedentaryHours,
        }
      : null,
    financial: financial
      ? {
          financialHealthIndex: financial.financialHealthIndex,
          bufferScore: financial.bufferScore,
          cashflowScore: financial.cashflowScore,
          protectionScore: financial.protectionScore,
          progressScore: financial.progressScore,
          emergencyFundMonths: financial.emergencyFundMonths,
          savingsRatePercent: financial.savingsRatePercent,
          debtToIncomePercent: financial.debtToIncomePercent,
        }
      : null,
    wellbeing: wellbeing
      ? {
          wellbeingIndex: wellbeing.wellbeingIndex,
          stressScore: wellbeing.stressScore,
          satisfactionScore: wellbeing.satisfactionScore,
          meaningScore: wellbeing.meaningScore,
          emotionalBalance: wellbeing.emotionalBalance,
        }
      : null,
    interpersonal: interpersonal
      ? {
          empathyBalance: interpersonal.empathyBalance,
          dominantStyle: interpersonal.dominantStyle,
          empathyPersonalDistress: interpersonal.empathyPersonalDistress,
        }
      : null,
    decision: decision
      ? {
          decisionIndex: decision.decisionIndex,
          accuracy: decision.accuracy,
          calibrationScore: decision.calibrationScore,
          overconfidence: decision.overconfidence,
          timePreferenceScore: decision.timePreferenceScore,
        }
      : null,
    sjt: sjt ? { overallScore: sjt.overallScore } : null,
    cognitiveLab: cognitiveLab
      ? {
          overallScore: cognitiveLab.overallScore,
          stroopScore: cognitiveLab.stroopScore,
          sartScore: cognitiveLab.sartScore,
          reasoningScore: cognitiveLab.reasoningScore,
        }
      : null,
    risk: risk
      ? {
          overallScore: risk.overallScore,
          financialScore: risk.financialScore,
          healthScore: risk.healthScore,
          recreationalScore: risk.recreationalScore,
          socialScore: risk.socialScore,
          ethicalScore: risk.ethicalScore,
        }
      : null,
    criticalThinking: criticalThinking
      ? {
          overallScore: criticalThinking.overallScore,
          assumptions: criticalThinking.assumptions,
          deductions: criticalThinking.deductions,
          inferences: criticalThinking.inferences,
          arguments: criticalThinking.arguments,
        }
      : null,
    disc: disc
      ? {
          dominant: disc.dominant,
          secondary: disc.secondary,
          balance: disc.balance,
          d: disc.d,
          i: disc.i,
          s: disc.s,
          c: disc.c,
        }
      : null,
    chronotype: chronotype
      ? {
          type: chronotype.type,
          score: chronotype.score,
        }
      : null,
    brainDominance: brainDominance
      ? {
          type: brainDominance.type,
          leftScore: brainDominance.leftScore,
          rightScore: brainDominance.rightScore,
        }
      : null,
    learningStyle: learningStyle
      ? {
          type: learningStyle.type,
          visualScore: learningStyle.visualScore,
          auditoryScore: learningStyle.auditoryScore,
          kinestheticScore: learningStyle.kinestheticScore,
        }
      : null,
    characterStrengths: characterStrengths
      ? {
          top: characterTop.map((s) => ({ labelEn: s.labelEn, labelZh: s.labelZh, labelJa: s.labelJa, score: s.score })),
          growth: characterGrowth.map((s) => ({ labelEn: s.labelEn, labelZh: s.labelZh, labelJa: s.labelJa, score: s.score })),
        }
      : null,
  };

  let llmAnswer: string | null = null;
  if (coachConfig && question) {
    llmAnswer = await callCoachLLM({ ...coachConfig, question, lang, context: coachContext });
  }

  function text(en: string, zh: string, ja: string) {
    return { en, zh, ja };
  }

  let answer;
  const lower = question.toLowerCase();
  if (/gap|weak|improve|短板|不足|薄弱|补/.test(lower) || /怎么提升|如何提升/.test(question)) {
    answer = text(
      gap
        ? `Your clearest growth area is ${gap.labelEn}. ${resilienceGrowth ? `Your resilience focus is ${resilienceGrowth.titleEn}: ${resilienceGrowth.actionsEn[0]}. ` : ""}${topCourse ? `I would start with "${topCourse.titleEn}" this week.` : "Start with one small weekly action."}`
        : "Complete more assessments first, then I can name your most concrete growth areas.",
      gap
        ? `你目前最明确的成长空间是「${gap.labelZh}」。${resilienceGrowth ? `韧性方面的重点是「${resilienceGrowth.titleZh}」：${resilienceGrowth.actionsZh[0]}。` : ""}${topCourse ? `本周建议先开始课程「${topCourse.titleZh}」。` : "先选一个本周可完成的小行动。"}`
        : "先完成更多测评，我才能给出更具体的成长空间。",
      gap
        ? `あなたの最も明確な成長領域は「${gap.labelEn}」です。${resilienceGrowth ? `レジリエンスの焦点は「${resilienceGrowth.titleEn}」：${resilienceGrowth.actionsEn[0]}。` : ""}${topCourse ? `今週はまず「${topCourse.titleEn}」を始めましょう。` : "今週できる小さな行動を1つ始めましょう。"}`
        : "まず残りのアセスメントを完了すると、具体的な成長領域を挙げられます。"
    );
  } else if (/plan|action|week|本周|计划|行动|做/.test(lower)) {
    answer = text(
      `You have ${streak} day${streak === 1 ? "" : "s"} of growth activity. ${activeGoals[0] ? `Your active goal is "${activeGoals[0].title}". ` : "You have no active goal yet - create one. "}${inProgressCourse && courseById.has(inProgressCourse.courseId) ? `Keep going with "${courseById.get(inProgressCourse.courseId)?.titleEn}".` : "Pick one recommended course to start."} Today: one 25-minute focused block, then update your streak.`,
      `你已有 ${streak} 天连续成长记录。${activeGoals[0] ? `当前进行中的目标是「${activeGoals[0].title}」。` : "还没有进行中的目标，先创建一个。"}${inProgressCourse && courseById.has(inProgressCourse.courseId) ? `继续推进课程「${courseById.get(inProgressCourse.courseId)?.titleZh}」。` : "选一门推荐课程开始。"}今天先做 25 分钟专注练习，再更新连续打卡。`,
      `成長記録は${streak}日連続です。${activeGoals[0] ? `進行中の目標：「${activeGoals[0].title}」。` : "まだ進行中の目標がありません。まず1つ作ってください。"}${inProgressCourse && courseById.has(inProgressCourse.courseId) ? `コース「${courseById.get(inProgressCourse.courseId)?.titleEn}」を続けましょう。` : "おすすめのコースを1つ選んで始めましょう。"}今日は25分の集中練習をして、連続記録を更新しましょう。`
    );
  } else if (/energy|sleep|recover|精力|睡眠|恢复|疲劳/.test(lower)) {
    answer = lifestyle
      ? text(
          `Your Energy Index is ${Math.round(lifestyle.energyIndex)}/100 (sleep ${Math.round(lifestyle.sleepScore)}, activity ${Math.round(lifestyle.activityScore)}, recovery ${Math.round(lifestyle.recoveryScore)}, load ${Math.round(lifestyle.loadScore)}). ${lifestyle.sleepHours < 7 ? "Sleep is below the 7-9 hour recommendation - protect bedtime first." : lifestyle.sedentaryHours >= 8 ? "Sedentary time is high; add short standing breaks." : "Keep your current rhythm and re-assess next week."}`,
          `你的精力指数为 ${Math.round(lifestyle.energyIndex)}/100（睡眠 ${Math.round(lifestyle.sleepScore)}、活动 ${Math.round(lifestyle.activityScore)}、恢复 ${Math.round(lifestyle.recoveryScore)}、负荷 ${Math.round(lifestyle.loadScore)}）。${lifestyle.sleepHours < 7 ? "睡眠低于 7-9 小时推荐值，先保住睡前时间。" : lifestyle.sedentaryHours >= 8 ? "久坐时间偏高，先加入短时起身活动。" : "节奏不错，下周重测看趋势。"}`,
          `エネルギー指数は${Math.round(lifestyle.energyIndex)}/100です（睡眠 ${Math.round(lifestyle.sleepScore)}、活動 ${Math.round(lifestyle.activityScore)}、回復 ${Math.round(lifestyle.recoveryScore)}、負荷 ${Math.round(lifestyle.loadScore)}）。${lifestyle.sleepHours < 7 ? "睡眠が7〜9時間の推奨値を下回っています。まず就寝時間を確保しましょう。" : lifestyle.sedentaryHours >= 8 ? "座位時間が長いので、短い立ち休憩を増やしましょう。" : "現在のリズムを維持し、来週再測定しましょう。"}`
        )
      : text("Take the Energy & Lifestyle profile first, then I can give you specific sleep, activity, and recovery advice.", "先完成精力与生活方式档案，我才能给出睡眠、活动和恢复方面的具体建议。", "まず「エネルギーとライフスタイル」プロフィールを完了すると、睡眠・活動・回復の具体的なアドバイスを出せます。");
  } else if (/wellbeing|stress|satisfaction|压力|情绪|心情|满意度|生活质量/.test(lower)) {
    answer = wellbeing
      ? text(
          `Your Wellbeing Index is ${Math.round(wellbeing.wellbeingIndex)}/100 (stress ${Math.round(wellbeing.stressScore)}, satisfaction ${Math.round(wellbeing.satisfactionScore)}, meaning ${Math.round(wellbeing.meaningScore)}, emotion ${Math.round(wellbeing.emotionalBalance)}). ${wellbeing.stressScore < 60 ? "Stress is elevated - protect recovery time first." : wellbeing.satisfactionScore < 60 ? "Satisfaction is below average; review how time and energy are allocated." : "Keep your current rhythm and re-assess in two weeks."}`,
          `你的生活质量指数为 ${Math.round(wellbeing.wellbeingIndex)}/100（压力 ${Math.round(wellbeing.stressScore)}、满意度 ${Math.round(wellbeing.satisfactionScore)}、意义感 ${Math.round(wellbeing.meaningScore)}、情绪 ${Math.round(wellbeing.emotionalBalance)}）。${wellbeing.stressScore < 60 ? "压力偏高，先保护恢复时间。" : wellbeing.satisfactionScore < 60 ? "满意度偏低，先检查时间和精力的分配。" : "保持当前节奏，两周后再测一次。"}`,
          `ウェルビーイング指数は${Math.round(wellbeing.wellbeingIndex)}/100です（ストレス ${Math.round(wellbeing.stressScore)}、満足度 ${Math.round(wellbeing.satisfactionScore)}、意味感 ${Math.round(wellbeing.meaningScore)}、感情 ${Math.round(wellbeing.emotionalBalance)}）。${wellbeing.stressScore < 60 ? "ストレスが高めです。まず回復時間を確保しましょう。" : wellbeing.satisfactionScore < 60 ? "満足度が平均を下回っています。時間とエネルギーの配分を見直しましょう。" : "現在のリズムを維持し、2週間後に再測定しましょう。"}`
        )
      : text("Complete the Stress & Wellbeing profile first, then I can read your stress, satisfaction, and emotional balance.", "先完成压力与生活质量档案，我才能读取你的压力、满意度和情绪平衡。", "まず「ストレスとウェルビーイング」プロフィールを完了すると、ストレス・満足度・感情のバランスを読み取れます。");
  } else if (/interpersonal|empathy|conflict|人际|共情|冲突|协作/.test(lower)) {
    answer = interpersonal
      ? text(
          `Your empathy balance is ${Math.round(interpersonal.empathyBalance)}/100 and your dominant conflict style is ${interpersonal.dominantStyle}. ${interpersonal.empathyPersonalDistress >= 70 ? "Personal distress is high - practice emotional boundaries before tense conversations." : "Match style to situation: collaborate on important issues, compromise when speed matters, and avoid only trivial conflicts."}`,
          `你的共情平衡为 ${Math.round(interpersonal.empathyBalance)}/100，主导冲突风格是「${styleZh[interpersonal.dominantStyle] || interpersonal.dominantStyle}」。${interpersonal.empathyPersonalDistress >= 70 ? "个人困扰偏高，紧张对话前先练习情绪边界。" : "按情境选风格：重要问题用协作，时间紧用折中，小事才回避。"}`,
          `共感バランスは${Math.round(interpersonal.empathyBalance)}/100、主な対立スタイルは「${styleJa[interpersonal.dominantStyle] || interpersonal.dominantStyle}」です。${interpersonal.empathyPersonalDistress >= 70 ? "個人的苦痛が高いので、難しい会話の前に感情の境界線を練習しましょう。" : "状況に合わせてスタイルを使い分けましょう：重要な問題は協調、時間がない時は妥協、些細な対立は回避。"}`
        )
      : text("Complete the Interpersonal & Collaboration profile first, then I can read your empathy and conflict style.", "先完成人际与协作档案，我才能读取你的共情和冲突风格。", "まず「対人・コラボレーション」プロフィールを完了すると、共感と対立スタイルを読み取れます。");
  } else if (/decision|calibration|confidence|accurate|accuracy|决策|校准|过度自信|时间偏好|自信/.test(lower)) {
    answer = decision
      ? text(
          `Your decision quality index is ${Math.round(decision.decisionIndex)}/100 (accuracy ${Math.round(decision.accuracy)}%, calibration ${Math.round(decision.calibrationScore)}, overconfidence ${Math.round(decision.overconfidence)}). Time preference: ${Math.round(decision.timePreferenceScore)}% patient. ${decision.overconfidence >= 15 ? "Confidence runs ahead of accuracy - practice probability estimates before big decisions." : decision.timePreferenceScore <= 30 ? "Strong immediate preference - use commitment devices for long-term goals." : "Calibration looks reasonable; keep tracking."}`,
          `你的决策质量指数为 ${Math.round(decision.decisionIndex)}/100（准确率 ${Math.round(decision.accuracy)}%、校准度 ${Math.round(decision.calibrationScore)}、过度自信 ${Math.round(decision.overconfidence)}）。长期偏好：${Math.round(decision.timePreferenceScore)}%。${decision.overconfidence >= 15 ? "自信高于实际准确率，重大决策前先做概率预判。" : decision.timePreferenceScore <= 30 ? "更偏好即时回报，长期目标需要借助承诺机制。" : "校准情况不错，继续保持记录。"}`,
          `意思決定品質指数は${Math.round(decision.decisionIndex)}/100です（正確さ ${Math.round(decision.accuracy)}%、キャリブレーション ${Math.round(decision.calibrationScore)}、過信 ${Math.round(decision.overconfidence)}）。長期選好：${Math.round(decision.timePreferenceScore)}%。${decision.overconfidence >= 15 ? "自信が実際の正確さを上回っています。大きな決断の前に確率を見積もりましょう。" : decision.timePreferenceScore <= 30 ? "即時報酬への選好が強いので、長期目標にはコミットメント装置を使いましょう。" : "キャリブレーションは良好です。記録を続けましょう。"}`
        )
      : text("Complete Decision Calibration & Time Preference first, then I can read your judgment quality.", "先完成决策校准与时间偏好，我才能读取你的判断质量。", "まず「意思決定キャリブレーション」を完了すると、判断の質を読み取れます。");
  } else if (/sjt|situation|情境|场合|应对/.test(lower)) {
    answer = sjt
      ? text(
          `Your workplace SJT overall is ${Math.round(sjt.overallScore)}%. ${sjt.overallScore >= 80 ? "Strong situational choices across communication, conflict, execution, and collaboration." : "Some work situations still need practice - check the SJT report for domain gaps and try role-plays or case discussions."}`,
          `你的工作情境判断总分为 ${Math.round(sjt.overallScore)}%。${sjt.overallScore >= 80 ? "在沟通、冲突、执行和协作情境中的选择都很稳健。" : "部分工作情境还可以提升，查看报告找出弱项，并用角色演练或案例讨论练习。"}`,
          `職場の状況判断スコアは${Math.round(sjt.overallScore)}%です。${sjt.overallScore >= 80 ? "コミュニケーション、対立、実行、協力の状況で安定した選択ができています。" : "一部の職場状況は練習の余地があります。レポートで弱い領域を確認し、ロールプレイやケース検討に取り組みましょう。"}`
        )
      : text("Complete the Workplace SJT first, then I can read how you tend to act in work situations.", "先完成工作情境判断，我才能读取你在工作情境中的行为倾向。", "まず「職場の状況判断テスト」を完了すると、仕事の状況での行動傾向を読み取れます。");
  } else if (/resilience|mindset|grit|韧性|心态|坚持|毅力/.test(lower)) {
    answer = resilienceGrowth
      ? text(`${resilienceGrowth.titleEn} is your lowest resilience dimension. ${resilienceGrowth.actionsEn[0]}`, `${resilienceGrowth.titleZh} 是你的韧性弱项。${resilienceGrowth.actionsZh[0]}`, `${resilienceGrowth.titleEn}が最も低いレジリエンス領域です。${resilienceGrowth.actionsEn[0]}`)
      : text("Complete the Growth & Resilience profile first, then I can target your weakest dimension.", "先完成成长韧性档案，我才能针对你最弱的维度给建议。", "まず「成長とレジリエンス」プロフィールを完了すると、最も弱い領域を特定できます。");
  } else if (/character|品格|強み/.test(lower)) {
    answer = characterStrengths
      ? text(
          `Your signature strengths are ${characterTop.map((s) => s.labelEn).join(", ")}. ${characterGrowth[0] ? `The most useful practice target is ${characterGrowth[0].labelEn}: ${characterGrowth[0].actionEn}` : "Keep applying your strengths in real tasks."}`,
          `你的核心优势是：${characterTop.map((s) => s.labelZh).join("、")}。${characterGrowth[0] ? `最值得练习的是「${characterGrowth[0].labelZh}」：${characterGrowth[0].actionZh}` : "继续在真实任务中运用你的优势。"}`,
          `主な強みは${characterTop.map((s) => s.labelJa).join("、")}です。${characterGrowth[0] ? `練習に最適なのは「${characterGrowth[0].labelJa}」：${characterGrowth[0].actionJa}` : "実際のタスクで強みを活かしましょう。"}`
        )
      : text("Complete the Character Strengths assessment first, then I can reflect your signature strengths.", "先完成品格优势测评，我才能帮你回看核心优势。", "まず品格の強みテストを完了すると、主な強みを振り返れます。");
  } else if (/strength|strong|优势|强项|擅长/.test(lower)) {
    answer = text(
      strength ? `Your signature strengths: ${report.profileStrengths.slice(0, 3).map((s) => s.labelEn).join(", ")}. Use your top strength on one important task this week.` : "Complete assessments first so I can name your signature strengths.",
      strength ? `你的核心优势：${report.profileStrengths.slice(0, 3).map((s) => s.labelZh).join("、")}。本周用第一优势完成一件重要的事。` : "先完成测评，我才能说出你的核心优势。",
      strength ? `あなたの代表的な強み：${report.profileStrengths.slice(0, 3).map((s) => s.labelEn).join("、")}。今週、最も強い強みを重要なタスク1つに使いましょう。` : "まずアセスメントを完了すると、代表的な強みを挙げられます。"
    );
  } else if (/career|role|job|职业|岗位|方向/.test(lower)) {
    answer = text(
      topRole ? `Your best match is ${topRole.role.nameEn} (${topRole.fitScore}%). ${topRole.role.directionsEn[0]} ${topCourse ? `A useful first course: "${topCourse.titleEn}".` : ""}` : "Complete assessments first, then I can recommend career directions.",
      topRole ? `你目前最匹配的岗位是「${topRole.role.nameZh}」（${topRole.fitScore}%）。${topRole.role.directionsZh[0]}${topCourse ? `可先学课程「${topCourse.titleZh}」。` : ""}` : "先完成测评，我才能推荐职业方向。",
      topRole ? `最適なマッチは「${topRole.role.nameEn}」（${topRole.fitScore}%）です。${topRole.role.directionsEn[0]}${topCourse ? `役立つ最初のコース：「${topCourse.titleEn}」。` : ""}` : "まずアセスメントを完了すると、キャリアの方向性を提案できます。"
    );
  } else if (/money|finance|save|debt|budget|saving|省钱|理财|储蓄|负债|预算|财务/.test(lower)) {
    answer = financial
      ? text(
          `Your Financial Health Index is ${Math.round(financial.financialHealthIndex)}/100 (buffer ${Math.round(financial.bufferScore)}, cashflow ${Math.round(financial.cashflowScore)}, protection ${Math.round(financial.protectionScore)}, progress ${Math.round(financial.progressScore)}). ${financial.emergencyFundMonths < 3 ? "Build emergency savings to at least 3 months of expenses first." : financial.savingsRatePercent < 20 ? "Try to raise your savings rate toward 20% of income." : financial.debtToIncomePercent > 50 ? "Reduce high-interest debt before increasing investing." : "Keep your current buffers and re-assess quarterly."}`,
          `你的财务健康指数为 ${Math.round(financial.financialHealthIndex)}/100（缓冲 ${Math.round(financial.bufferScore)}、现金流 ${Math.round(financial.cashflowScore)}、保障 ${Math.round(financial.protectionScore)}、长期积累 ${Math.round(financial.progressScore)}）。${financial.emergencyFundMonths < 3 ? "先把应急储备补到至少 3 个月支出。" : financial.savingsRatePercent < 20 ? "试着把储蓄率提高到收入的 20% 附近。" : financial.debtToIncomePercent > 50 ? "先减少高息负债，再考虑增加投资。" : "保持当前节奏，每季度复测一次。"}`,
          `ファイナンシャルヘルス指数は${Math.round(financial.financialHealthIndex)}/100です（備え ${Math.round(financial.bufferScore)}、キャッシュフロー ${Math.round(financial.cashflowScore)}、保護 ${Math.round(financial.protectionScore)}、長期成長 ${Math.round(financial.progressScore)}）。${financial.emergencyFundMonths < 3 ? "まず緊急資金を支出の3ヶ月分以上にしましょう。" : financial.savingsRatePercent < 20 ? "貯蓄率を収入の20%に近づけましょう。" : financial.debtToIncomePercent > 50 ? "投資を増やす前に、高金利の負債を減らしましょう。" : "現在の備えを維持し、四半期ごとに再測定しましょう。"}`
        )
      : text("Complete the Financial Health Profile first, then I can read your buffer, cashflow, protection, and progress.", "先完成财务健康画像，我才能读取你的应急缓冲、现金流、保障与长期积累。", "まず「ファイナンシャルヘルス」プロフィールを完了すると、備え・キャッシュフロー・保護・長期成長を読み取れます。");
  } else if (/cognitive|attention|focus|stroop|sart|reasoning|专注|注意力|认知|思考力|集中|認識/.test(lower)) {
    answer = cognitiveLab
      ? text(
          `Your Cognitive Lab score is ${Math.round(cognitiveLab.overallScore)}/100 (Stroop ${Math.round(cognitiveLab.stroopScore)}, SART ${Math.round(cognitiveLab.sartScore)}, reasoning ${Math.round(cognitiveLab.reasoningScore)}). ${cognitiveLab.sartScore < 60 ? "Attention is the weakest part - practice short focused sessions with one task at a time." : cognitiveLab.reasoningScore < 60 ? "Spend 15 minutes a day on sequence or pattern puzzles to build reasoning." : "Your objective lab scores look steady; keep training with focused practice."}`,
          `你的认知实验室得分为 ${Math.round(cognitiveLab.overallScore)}/100（Stroop ${Math.round(cognitiveLab.stroopScore)}、SART ${Math.round(cognitiveLab.sartScore)}、推理 ${Math.round(cognitiveLab.reasoningScore)}）。${cognitiveLab.sartScore < 60 ? "注意力是最弱的部分，先练习短时专注和一次只做一件事。" : cognitiveLab.reasoningScore < 60 ? "每天花 15 分钟做数列或图形推理，逐步提升推理能力。" : "客观实验室成绩比较稳定，继续保持专注练习。"}`,
          `認知ラボのスコアは${Math.round(cognitiveLab.overallScore)}/100です（ストループ ${Math.round(cognitiveLab.stroopScore)}、SART ${Math.round(cognitiveLab.sartScore)}、推論 ${Math.round(cognitiveLab.reasoningScore)}）。${cognitiveLab.sartScore < 60 ? "注意力が最も弱い部分です。短い集中練習と1つずつのタスクから始めましょう。" : cognitiveLab.reasoningScore < 60 ? "数列やパターンのパズルを毎日15分行い、推論力を高めましょう。" : "客観的なスコアは安定しています。集中練習を続けましょう。"}`
        )
      : text("Complete the Cognitive Lab first, then I can read your attention and reasoning.", "先完成认知实验室，我才能读取你的注意力和推理表现。", "まず「認知ラボ」を完了すると、注意力と推論力を読み取れます。");
  } else if (/risk|adventur|冒险|风险|リスク/.test(lower)) {
    answer = risk
      ? text(
          `Your risk attitude overall is ${Math.round(risk.overallScore)}/100 (financial ${Math.round(risk.financialScore)}, health ${Math.round(risk.healthScore)}, recreational ${Math.round(risk.recreationalScore)}, social ${Math.round(risk.socialScore)}, ethical ${Math.round(risk.ethicalScore)}). ${risk.overallScore >= 70 ? "You lean toward risk across domains - add a small check before large decisions." : risk.overallScore <= 35 ? "You lean cautious - make sure you are not avoiding necessary change." : "Your risk profile is balanced; check domain scores for the next step."}`,
          `你的风险态度总分为 ${Math.round(risk.overallScore)}/100（财务 ${Math.round(risk.financialScore)}、健康 ${Math.round(risk.healthScore)}、娱乐 ${Math.round(risk.recreationalScore)}、社交 ${Math.round(risk.socialScore)}、道德 ${Math.round(risk.ethicalScore)}）。${risk.overallScore >= 70 ? "你在多数领域偏向冒险，重大决定前先加一道检查。" : risk.overallScore <= 35 ? "你偏向谨慎，注意不要因为害怕而回避必要的改变。" : "风险画像比较均衡，下一步看具体领域分数。"}`,
          `リスク態度の全体スコアは${Math.round(risk.overallScore)}/100です（財務 ${Math.round(risk.financialScore)}、健康 ${Math.round(risk.healthScore)}、娯楽 ${Math.round(risk.recreationalScore)}、社交 ${Math.round(risk.socialScore)}、倫理 ${Math.round(risk.ethicalScore)}）。${risk.overallScore >= 70 ? "多くの領域でリスクを好む傾向があります。大きな決断の前に1つ確認を加えましょう。" : risk.overallScore <= 35 ? "慎重な傾向です。必要な変化を避けていないか確認しましょう。" : "リスクプロフィールは均衡しています。次は領域別スコアを確認しましょう。"}`
        )
      : text("Complete the Multi-Domain Risk profile first, then I can read your risk attitude.", "先完成多领域风险态度，我才能读取你的风险偏好。", "まず「マルチドメイン・リスク」プロフィールを完了すると、リスク態度を読み取れます。");
  } else if (/critical|assumption|deduction|inference|argument|批判|假设|演绎|推论/.test(lower)) {
    answer = criticalThinking
      ? text(
          `Your critical thinking score is ${Math.round(criticalThinking.overallScore)}/100 (assumptions ${Math.round(criticalThinking.assumptions)}, deductions ${Math.round(criticalThinking.deductions)}, inferences ${Math.round(criticalThinking.inferences)}, arguments ${Math.round(criticalThinking.arguments)}). ${Math.min(criticalThinking.assumptions, criticalThinking.deductions, criticalThinking.inferences, criticalThinking.arguments) < 60 ? "The lowest subtest is your first practice target - review the report advice and try one structured reasoning exercise daily." : "Your critical thinking profile is strong; keep applying it to real decisions."}`,
          `你的批判性思维得分为 ${Math.round(criticalThinking.overallScore)}/100（假设 ${Math.round(criticalThinking.assumptions)}、演绎 ${Math.round(criticalThinking.deductions)}、推断 ${Math.round(criticalThinking.inferences)}、论证 ${Math.round(criticalThinking.arguments)}）。${Math.min(criticalThinking.assumptions, criticalThinking.deductions, criticalThinking.inferences, criticalThinking.arguments) < 60 ? "最低的子测试就是你的第一个练习目标，查看报告建议，每天做一次结构化推理练习。" : "批判性思维画像很强，继续用在真实决策中。"}`,
          `批判的思考スコアは${Math.round(criticalThinking.overallScore)}/100です（仮定 ${Math.round(criticalThinking.assumptions)}、演繹 ${Math.round(criticalThinking.deductions)}、推論 ${Math.round(criticalThinking.inferences)}、論証 ${Math.round(criticalThinking.arguments)}）。${Math.min(criticalThinking.assumptions, criticalThinking.deductions, criticalThinking.inferences, criticalThinking.arguments) < 60 ? "最も低いサブテストが最初の練習目標です。レポートのアドバイスを確認し、毎日1つ構造化された推論練習を行いましょう。" : "批判的思考のプロフィールは強いです。実際の決断にも応用しましょう。"}`
        )
      : text("Complete the Critical Thinking assessment first, then I can read your reasoning strengths.", "先完成批判性思维测评，我才能读取你的推理强项。", "まず「批判的思考」アセスメントを完了すると、推論の強みを読み取れます。");
  } else if (/disc|dominant|work style|工作风格|働き方|スタイル/.test(lower)) {
    answer = disc
      ? text(
          `Your dominant work style is ${disc.dominant} with ${disc.secondary} as secondary (D ${Math.round(disc.d)} I ${Math.round(disc.i)} S ${Math.round(disc.s)} C ${Math.round(disc.c)}). ${disc.balance < 50 ? "One style dominates - stretch into the opposite style when the situation needs it." : "Your style mix is balanced; use your dominant style for energy and secondary style for flexibility."}`,
          `你的主导工作风格是 ${disc.dominant}，次要风格是 ${disc.secondary}（D ${Math.round(disc.d)} I ${Math.round(disc.i)} S ${Math.round(disc.s)} C ${Math.round(disc.c)}）。${disc.balance < 50 ? "一种风格占主导，情境需要时可以练习切换到相反风格。" : "风格搭配比较均衡，用主导风格保持能量，用次要风格增加灵活性。"}`,
          `主な働き方スタイルは${disc.dominant}、副次は${disc.secondary}です（D ${Math.round(disc.d)} I ${Math.round(disc.i)} S ${Math.round(disc.s)} C ${Math.round(disc.c)}）。${disc.balance < 50 ? "1つのスタイルが強いです。状況に応じて反対のスタイルも練習しましょう。" : "スタイルのバランスは良いです。主スタイルで活力を保ち、副次スタイルで柔軟性を出しましょう。"}`
        )
      : text("Complete the DISC assessment first, then I can read your work style.", "先完成 DISC 工作风格测评，我才能读取你的工作风格。", "まず「DISC」アセスメントを完了すると、働き方スタイルを読み取れます。");
  } else if (/strength|character|品格|強み/.test(lower)) {
    answer = characterStrengths
      ? text(
          `Your signature strengths are ${characterTop.map((s) => s.labelEn).join(", ")}. ${characterGrowth[0] ? `The most useful practice target is ${characterGrowth[0].labelEn}: ${characterGrowth[0].actionEn}` : "Keep applying your strengths in real tasks."}`,
          `你的核心优势是：${characterTop.map((s) => s.labelZh).join("、")}。${characterGrowth[0] ? `最值得练习的是「${characterGrowth[0].labelZh}」：${characterGrowth[0].actionZh}` : "继续在真实任务中运用你的优势。"}`,
          `主な強みは${characterTop.map((s) => s.labelJa).join("、")}です。${characterGrowth[0] ? `練習に最適なのは「${characterGrowth[0].labelJa}」：${characterGrowth[0].actionJa}` : "実際のタスクで強みを活かしましょう。"}`
        )
      : text("Complete the Character Strengths assessment first, then I can reflect your signature strengths.", "先完成品格优势测评，我才能帮你回看核心优势。", "まず品格の強みテストを完了すると、主な強みを振り返れます。");
  } else if (/chronotype|brain dominance|learning style|morning|evening|昼夜|左右脑|学习风格|朝型|夜型|脳|学習スタイル/.test(lower)) {
    answer = text(
      `${chronotype ? `Your chronotype is ${chronotype.type} (${Math.round(chronotype.score)}). ` : ""}${brainDominance ? `Brain preference: ${brainDominance.type} (left ${Math.round(brainDominance.leftScore)}, right ${Math.round(brainDominance.rightScore)}). ` : ""}${learningStyle ? `Learning style: ${learningStyle.type} (visual ${Math.round(learningStyle.visualScore)}, auditory ${Math.round(learningStyle.auditoryScore)}, kinesthetic ${Math.round(learningStyle.kinestheticScore)}).` : "Complete the fun self-knowledge tests first, then I can reflect your preferences back."}`,
      `${chronotype ? `你的昼夜节律类型是 ${chronotype.type}（${Math.round(chronotype.score)}）。` : ""}${brainDominance ? `左右脑偏好：${brainDominance.type}（左脑 ${Math.round(brainDominance.leftScore)}，右脑 ${Math.round(brainDominance.rightScore)}）。` : ""}${learningStyle ? `学习风格：${learningStyle.type}（视觉 ${Math.round(learningStyle.visualScore)}，听觉 ${Math.round(learningStyle.auditoryScore)}，动觉 ${Math.round(learningStyle.kinestheticScore)}）。` : "先完成趣味自我了解测试，我才能帮你回看这些偏好。"}`,
      `${chronotype ? `あなたのクロノタイプは${typeJa[chronotype.type] || chronotype.type}（${Math.round(chronotype.score)}）です。` : ""}${brainDominance ? `脳の利き：${typeJa[brainDominance.type] || brainDominance.type}（左脳 ${Math.round(brainDominance.leftScore)}、右脳 ${Math.round(brainDominance.rightScore)}）。` : ""}${learningStyle ? `学習スタイル：${typeJa[learningStyle.type] || learningStyle.type}（視覚 ${Math.round(learningStyle.visualScore)}、聴覚 ${Math.round(learningStyle.auditoryScore)}、運動感覚 ${Math.round(learningStyle.kinestheticScore)}）。` : "まず楽しい自己理解テストを完了すると、好みを振り返れます。"}`
    );
  } else {
    answer = text(
      `You have completed ${report.completion}/6 core assessments with a ${streak}-day streak. ${activeGoals[0] ? `Your active goal: "${activeGoals[0].title}". ` : ""}Next: complete the next recommended assessment, then turn one recommendation into a goal.`,
      `你已完成 ${report.completion}/6 项主线测评，连续成长 ${streak} 天。${activeGoals[0] ? `当前目标：「${activeGoals[0].title}」。` : ""}下一步：完成下一个推荐测评，然后把一条建议加入目标。`,
      `主なアセスメントは ${report.completion}/6 完了、成長記録は${streak}日連続です。${activeGoals[0] ? `現在の目標：「${activeGoals[0].title}」。` : ""}次のステップ：次のおすすめアセスメントを完了し、推奨事項を1つ目標にしましょう。`
    );
  }

  const suggestions = [
    text("How should I improve my gaps?", "我的短板怎么补？", "自分の弱点をどう改善しますか？"),
    text("What should I do this week?", "这周该做什么？", "今週は何をすべきですか？"),
    text("How is my energy and sleep?", "我的精力和睡眠怎么样？", "エネルギーと睡眠はどうですか？"),
    text("How is my financial health?", "我的财务健康怎么样？", "ファイナンシャルヘルスはどうですか？"),
    text("Which role fits me best?", "哪个岗位最适合我？", "どの役割が自分に合っていますか？"),
    text("How is my stress and wellbeing?", "我的压力和状态怎么样？", "ストレスとウェルビーイングはどうですか？"),
    text("How do I handle conflict?", "我处理冲突的方式是什么？", "対立はどう対処していますか？"),
    text("How accurate are my judgments?", "我的判断准确吗？", "自分の判断は正確ですか？"),
  ];

  if (llmAnswer) {
    answer = { en: llmAnswer, zh: llmAnswer, ja: llmAnswer };
  }

  db.coachMessages.add(session.id, "user", question, lang);
  db.coachMessages.add(session.id, "assistant", lang === "en" ? answer.en : lang === "ja" ? answer.ja : answer.zh, lang);

  return NextResponse.json({ answer, suggestions, conversation: db.coachMessages.list(session.id, 20) });
}

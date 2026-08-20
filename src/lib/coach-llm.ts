export interface CoachLLMConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface CoachHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export interface CoachPlanContext {
  phaseTitleEn: string;
  phaseTitleZh: string;
  nextActionEn: string;
  nextActionZh: string;
  doneCount: number;
  totalCount: number;
}

export interface CoachReviewContext {
  wentWell: string | null;
  blockers: string | null;
  nextFocus: string | null;
  daysSince: number | null;
}

export interface CoachContext {
  question: string;
  lang: "zh" | "en" | "ja";
  history: CoachHistoryMessage[];
  plan: CoachPlanContext | null;
  lastReview: CoachReviewContext | null;
  weeklyReports?: Array<{
    weekStart: string;
    summaryEn: string;
    summaryZh: string;
    focusEn: string;
    focusZh: string;
    activeDays: number;
    goalsDone: number;
    lessonsDone: number;
    coursesDone: number;
    planDone: number;
    planTotal: number;
  }>;
  completion: number;
  streak: number;
  strengths: string[];
  gaps: string[];
  topRole: {
    nameEn: string;
    nameZh: string;
    fitScore: number;
    directionsEn: string[];
    directionsZh: string[];
  } | null;
  courses: Array<{ titleEn: string; titleZh: string }>;
  courseRatings: Array<{
    courseId: string;
    titleEn: string;
    titleZh: string;
    baselineRating: number | null;
    outcomeRating: number | null;
  }>;
  activeGoals: string[];
  inProgressCourse: { titleEn: string; titleZh: string } | null;
  resilience: {
    titleEn: string;
    titleZh: string;
    actionsEn: string[];
    actionsZh: string[];
  } | null;
  lifestyle: {
    energyIndex: number;
    sleepScore: number;
    activityScore: number;
    recoveryScore: number;
    loadScore: number;
    sleepHours: number;
    sedentaryHours: number;
  } | null;
  financial: {
    financialHealthIndex: number;
    bufferScore: number;
    cashflowScore: number;
    protectionScore: number;
    progressScore: number;
    emergencyFundMonths: number;
    savingsRatePercent: number;
    debtToIncomePercent: number;
  } | null;
  wellbeing: {
    wellbeingIndex: number;
    stressScore: number;
    satisfactionScore: number;
    meaningScore: number;
    emotionalBalance: number;
  } | null;
  interpersonal: {
    empathyBalance: number;
    dominantStyle: string;
    empathyPersonalDistress: number;
  } | null;
  decision: {
    decisionIndex: number;
    accuracy: number;
    calibrationScore: number;
    overconfidence: number;
    timePreferenceScore: number;
  } | null;
  sjt: { overallScore: number } | null;
  cognitiveLab: {
    overallScore: number;
    stroopScore: number;
    sartScore: number;
    reasoningScore: number;
  } | null;
  risk: {
    overallScore: number;
    financialScore: number;
    healthScore: number;
    recreationalScore: number;
    socialScore: number;
    ethicalScore: number;
  } | null;
  criticalThinking: {
    overallScore: number;
    assumptions: number;
    deductions: number;
    inferences: number;
    arguments: number;
  } | null;
  disc: {
    dominant: string;
    secondary: string;
    balance: number;
    d: number;
    i: number;
    s: number;
    c: number;
  } | null;
  chronotype: {
    type: string;
    score: number;
  } | null;
  brainDominance: {
    type: string;
    leftScore: number;
    rightScore: number;
  } | null;
  learningStyle: {
    type: string;
    visualScore: number;
    auditoryScore: number;
    kinestheticScore: number;
  } | null;
  characterStrengths: {
    top: Array<{ labelEn: string; labelZh: string; labelJa: string; score: number }>;
    growth: Array<{ labelEn: string; labelZh: string; labelJa: string; score: number }>;
  } | null;
}

export function getCoachLLMConfig(
  env: Record<string, string | undefined> = process.env
): CoachLLMConfig | null {
  const apiKey = env.COACH_LLM_API_KEY?.trim();
  if (!apiKey) return null;
  return {
    apiKey,
    baseUrl: (env.COACH_LLM_BASE_URL?.trim() || "https://api.openai.com/v1").replace(/\/+$/, ""),
    model: env.COACH_LLM_MODEL?.trim() || "gpt-4o-mini",
  };
}

export function buildCoachPrompt(context: CoachContext): { system: string; user: string } {
  const {
    question,
    lang,
    completion,
    streak,
    strengths,
    gaps,
    topRole,
    courses,
    courseRatings,
    activeGoals,
    inProgressCourse,
    resilience,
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
    history,
    plan,
    lastReview,
    weeklyReports,
  } = context;

  const data = {
    coreAssessmentCompletion: `${completion}/6`,
    growthStreakDays: streak,
    signatureStrengths: strengths,
    growthAreas: gaps,
    topRole: topRole
      ? {
          nameEn: topRole.nameEn,
          nameZh: topRole.nameZh,
          fitScore: topRole.fitScore,
          firstDirectionEn: topRole.directionsEn[0] ?? "",
          firstDirectionZh: topRole.directionsZh[0] ?? "",
        }
      : null,
    recommendedCourses: courses.slice(0, 3),
    courseRatings,
    activeGoals,
    inProgressCourse,
    resilience,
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
    conversationHistory: history.slice(-8),
    personalPlan: plan
      ? {
          currentPhaseEn: plan.phaseTitleEn,
          currentPhaseZh: plan.phaseTitleZh,
          nextActionEn: plan.nextActionEn,
          nextActionZh: plan.nextActionZh,
          doneCount: plan.doneCount,
          totalCount: plan.totalCount,
        }
      : null,
    lastWeeklyReview: lastReview
      ? {
          wentWell: lastReview.wentWell,
          blockers: lastReview.blockers,
          nextFocus: lastReview.nextFocus,
          daysSince: lastReview.daysSince,
        }
      : null,
    weeklyReportMemory: (weeklyReports || []).slice(0, 3).map((report) => ({
      weekStart: report.weekStart,
      summaryEn: report.summaryEn,
      summaryZh: report.summaryZh,
      focusEn: report.focusEn,
      focusZh: report.focusZh,
      activeDays: report.activeDays,
      goalsDone: report.goalsDone,
      lessonsDone: report.lessonsDone,
      coursesDone: report.coursesDone,
      planDone: report.planDone,
      planTotal: report.planTotal,
    })),
  };

  return {
    system: [
      "You are the MindQuest Growth Coach, a supportive personal-development assistant inside a self-serve psychological assessment app.",
      "Use ONLY the user's provided profile data, goals, courses, and activity to give one concrete, encouraging, actionable answer.",
      `Answer in ${lang === "zh" ? "Simplified Chinese" : lang === "ja" ? "Japanese" : "English"}.`,
      "Keep the answer to 2-5 short sentences. Never invent scores, diagnoses, or recommendations that are not in the data.",
      "If relevant data is missing, say what is missing and suggest the next assessment or one small step instead of guessing.",
      "Prefer actions the user can take this week, and mention courses or reports from the data only when relevant.",
      "Use conversation history to continue the thread naturally, answer the newest question, and avoid repeating earlier advice verbatim.",
    ].join(" "),
    user: `Question: ${question}\n\nUser profile data:\n${JSON.stringify(data, null, 2)}`,
  };
}

type FetchLike = (
  url: string,
  init?: RequestInit
) => Promise<Pick<Response, "ok" | "json">>;

export async function callCoachLLM(options: {
  apiKey: string;
  baseUrl: string;
  model: string;
  question: string;
  lang: "zh" | "en" | "ja";
  context: CoachContext;
  fetchImpl?: FetchLike;
}): Promise<string | null> {
  const {
    apiKey,
    baseUrl,
    model,
    question,
    lang,
    context,
    fetchImpl = globalThis.fetch as unknown as FetchLike,
  } = options;
  const prompt = buildCoachPrompt({ ...context, question, lang });

  try {
    const res = await fetchImpl(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: prompt.system },
          { role: "user", content: prompt.user },
        ],
        temperature: 0.5,
        max_tokens: 600,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    const content = data?.choices?.[0]?.message?.content;
    return typeof content === "string" && content.trim() ? content.trim() : null;
  } catch {
    return null;
  }
}

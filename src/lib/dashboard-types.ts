export interface AssessmentRow {
  key: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  done: boolean;
  score: number;
  href: string;
}

export interface OverviewData {
  user: { name: string; email: string; plan: "free" | "pro"; isTrial?: boolean; trialEndsAt?: string | null; stripeStatus?: string | null; creemStatus?: string | null };
  goal: { roleKey: string; nameEn: string; nameZh: string; fitScore: number | null; coverage: number } | null;
  badges: {
    badges: Array<{ key: string; labelEn: string; labelZh: string; labelJa: string; icon: string; earned: boolean }>;
    main: { key: string; labelEn: string; labelZh: string; labelJa: string; icon: string; earned: boolean } | null;
  };
  normsOptIn: boolean;
  normsContributors: number;
  completion: { sixDone: number; mbtiDone: boolean };
  overallScore: number | null;
  assessments: AssessmentRow[];
  mbti: { type: string } | null;
  resilience: { done: boolean; growthMindset: number; learningAgility: number; resilience: number; perseverance: number };
  lifestyle: { done: boolean; energyIndex: number; sleepScore: number; activityScore: number; recoveryScore: number; loadScore: number };
  financial: { done: boolean; financialHealthIndex: number; bufferScore: number; cashflowScore: number; protectionScore: number; progressScore: number };
  cognitiveLab: { done: boolean; overallScore: number };
  nBack: { done: boolean; score: number };
  processingSpeed: { done: boolean; score: number };
  taskSwitching: { done: boolean; score: number };
  decision: { done: boolean; decisionIndex: number; accuracy: number; calibrationScore: number; timePreferenceScore: number };
  sjt: { done: boolean; overallScore: number };
  criticalThinking: { done: boolean; overallScore: number };
  disc: { done: boolean; dominant: string; d: number; i: number; s: number; c: number; balance: number };
  wellbeing: { done: boolean; wellbeingIndex: number; stressScore: number; satisfactionScore: number; meaningScore: number; emotionalBalance: number };
  interpersonal: { done: boolean; empathyBalance: number; dominantStyle: string; styleBalance: number };
  chronotype: { done: boolean; score: number; type: string };
  brainDominance: { done: boolean; leftScore: number; rightScore: number; type: string };
  learningStyle: { done: boolean; visualScore: number; auditoryScore: number; kinestheticScore: number; type: string };
  talent: Array<{ key: string; nameEn: string; nameZh: string; fitScore: number }>;
  growth: { inProgress: number; done: number; saved: number };
  today: {
    streak: number;
    reviewDue: boolean;
    reviewDaysAgo: number;
    nextLesson: { courseId: string; courseTitleEn: string; courseTitleZh: string; lessonTitleEn: string; lessonTitleZh: string } | null;
    courseReviewsDue: Array<{
      courseId: string;
      courseTitleEn: string;
      courseTitleZh: string;
      lessonTitleEn: string;
      lessonTitleZh: string;
      dueKey: string;
      dueDays: number;
    }>;
    nextAssessment: { key: string; labelEn: string; labelZh: string; labelJa: string } | null;
    allCoreDone: boolean;
  };
  shareActive: boolean;
}

// Canonical SQLite schema for the MindQuest data layer.
// Used by src/lib/db.ts at runtime and by scripts (init/reset/migrate).
export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS "User" (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL DEFAULT 'free',
  password TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  trialEndsAt TEXT,
  stripeCustomerId TEXT,
  stripeSubscriptionId TEXT,
  stripeStatus TEXT,
  creemCustomerId TEXT,
  creemSubscriptionId TEXT,
  creemStatus TEXT,
  referralCode TEXT,
  referredBy TEXT,
  normsOptIn INTEGER NOT NULL DEFAULT 0,
  sessionVersion INTEGER NOT NULL DEFAULT 0,
  goalRoleKey TEXT
);

CREATE TABLE IF NOT EXISTS "BigFiveAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  openness REAL,
  conscientiousness REAL,
  extraversion REAL,
  agreeableness REAL,
  neuroticism REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_bigfive_user" ON "BigFiveAssessment"("userId");

CREATE TABLE IF NOT EXISTS "BigFiveAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "BigFiveAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_bigfive_answer" ON "BigFiveAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "MIAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  linguistic REAL,
  logicalMathematical REAL,
  spatial REAL,
  musical REAL,
  bodilyKinesthetic REAL,
  interpersonal REAL,
  intrapersonal REAL,
  naturalistic REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_mi_user" ON "MIAssessment"("userId");

CREATE TABLE IF NOT EXISTS "MIAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "MIAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_mi_answer" ON "MIAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "CognitiveAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  logicScore REAL,
  logicTime REAL,
  logicCorrect INTEGER,
  logicTotal INTEGER,
  memorySpan INTEGER,
  memoryBackwardSpan INTEGER,
  memoryCorrect INTEGER,
  memoryTotal INTEGER,
  speedScore REAL,
  speedCorrect INTEGER,
  speedTotal INTEGER,
  overallScore REAL,
  iqEstimate INTEGER,
  verbalScore REAL,
  verbalCorrect INTEGER,
  verbalTotal INTEGER,
  numericalScore REAL,
  numericalCorrect INTEGER,
  numericalTotal INTEGER,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_cognitive_user" ON "CognitiveAssessment"("userId");

CREATE TABLE IF NOT EXISTS "CognitiveAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  time REAL,
  FOREIGN KEY ("assessmentId") REFERENCES "CognitiveAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_cognitive_answer" ON "CognitiveAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "ValuesAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  selfDirection REAL,
  stimulation REAL,
  hedonism REAL,
  achievement REAL,
  power REAL,
  security REAL,
  conformity REAL,
  tradition REAL,
  benevolence REAL,
  universalism REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_values_user" ON "ValuesAssessment"("userId");

CREATE TABLE IF NOT EXISTS "ValuesAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "ValuesAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_values_answer" ON "ValuesAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "EQAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  selfAwareness REAL,
  emotionRegulation REAL,
  empathy REAL,
  communication REAL,
  conflictResolution REAL,
  collaboration REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_eq_user" ON "EQAssessment"("userId");

CREATE TABLE IF NOT EXISTS "EQAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "EQAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_eq_answer" ON "EQAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "CapabilityAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  heightCm REAL,
  weightKg REAL,
  age INTEGER,
  sleepHours REAL,
  exercisePerWeek INTEGER,
  stepsPerDay INTEGER,
  strength REAL,
  endurance REAL,
  flexibility REAL,
  coordination REAL,
  vocabulary REAL,
  expression REAL,
  comprehension REAL,
  planning REAL,
  focus REAL,
  collaboration REAL,
  adaptability REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_capability_user" ON "CapabilityAssessment"("userId");

CREATE TABLE IF NOT EXISTS "CapabilityAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "CapabilityAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_capability_answer" ON "CapabilityAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "MBTIAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  type TEXT,
  eScore REAL,
  iScore REAL,
  sScore REAL,
  nScore REAL,
  tScore REAL,
  fScore REAL,
  jScore REAL,
  pScore REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_mbti_user" ON "MBTIAssessment"("userId");

CREATE TABLE IF NOT EXISTS "MBTIAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "MBTIAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_mbti_answer" ON "MBTIAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "ResilienceAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  growthMindset REAL,
  learningAgility REAL,
  resilience REAL,
  perseverance REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_resilience_user" ON "ResilienceAssessment"("userId");

CREATE TABLE IF NOT EXISTS "ResilienceAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "ResilienceAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_resilience_answer" ON "ResilienceAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "LifestyleAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  sleepHours REAL,
  sleepQuality INTEGER,
  sleepRegular INTEGER,
  exerciseDays INTEGER,
  moderateMinutes INTEGER,
  vigorousMinutes INTEGER,
  stepsPerDay INTEGER,
  sedentaryHours REAL,
  stressDays INTEGER,
  recoveryQuality INTEGER,
  restBreaks INTEGER,
  energyAfterWork INTEGER,
  workHours INTEGER,
  screenHours REAL,
  pressureLevel INTEGER,
  sleepScore REAL,
  activityScore REAL,
  recoveryScore REAL,
  loadScore REAL,
  energyIndex REAL,
  metMinutes INTEGER,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_lifestyle_user" ON "LifestyleAssessment"("userId");

CREATE TABLE IF NOT EXISTS "FinancialAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  emergencyFundMonths REAL,
  savingsRatePercent REAL,
  debtToIncomePercent REAL,
  monthlySurplusPercent REAL,
  incomeStability REAL,
  budgetTracking REAL,
  insuranceCoverage REAL,
  contingencyPlan REAL,
  financialStress REAL,
  investmentDiversification REAL,
  longTermPlan REAL,
  retirementPlanning REAL,
  bufferScore REAL,
  cashflowScore REAL,
  protectionScore REAL,
  progressScore REAL,
  financialHealthIndex REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_financial_user" ON "FinancialAssessment"("userId");

CREATE TABLE IF NOT EXISTS "DecisionAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  correct INTEGER,
  total INTEGER,
  accuracy REAL,
  avgConfidence REAL,
  calibrationScore REAL,
  overconfidence REAL,
  patientChoices INTEGER,
  totalChoices INTEGER,
  timePreferenceScore REAL,
  decisionIndex REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_decision_user" ON "DecisionAssessment"("userId");

CREATE TABLE IF NOT EXISTS "CriticalThinkingAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  correct INTEGER,
  total INTEGER,
  overallScore REAL,
  assumptions REAL,
  deductions REAL,
  inferences REAL,
  arguments REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_critical_thinking_user" ON "CriticalThinkingAssessment"("userId");

CREATE TABLE IF NOT EXISTS "DiscAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  d REAL,
  i REAL,
  s REAL,
  c REAL,
  dominant TEXT,
  secondary TEXT,
  balance REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_disc_user" ON "DiscAssessment"("userId");

CREATE TABLE IF NOT EXISTS "SjtAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  overallScore REAL,
  communicationScore REAL,
  conflictScore REAL,
  executionScore REAL,
  collaborationScore REAL,
  customerScore REAL,
  delegationScore REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_sjt_user" ON "SjtAssessment"("userId");

CREATE TABLE IF NOT EXISTS "WellbeingAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  stressRaw REAL,
  stressScore REAL,
  satisfactionRaw REAL,
  satisfactionScore REAL,
  meaningRaw REAL,
  meaningScore REAL,
  positiveAffect REAL,
  negativeAffect REAL,
  emotionalBalance REAL,
  wellbeingIndex REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_wellbeing_user" ON "WellbeingAssessment"("userId");

CREATE TABLE IF NOT EXISTS "InterpersonalAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  empathyPerspectiveTaking REAL,
  empathyEmpathicConcern REAL,
  empathyPersonalDistress REAL,
  empathyFantasy REAL,
  empathyBalance REAL,
  conflictCompeting REAL,
  conflictCollaborating REAL,
  conflictCompromising REAL,
  conflictAvoiding REAL,
  conflictAccommodating REAL,
  dominantStyle TEXT,
  secondaryStyle TEXT,
  styleBalance REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_interpersonal_user" ON "InterpersonalAssessment"("userId");

CREATE TABLE IF NOT EXISTS "GrowthReview" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  weekStart TEXT NOT NULL,
  wentWell TEXT NOT NULL,
  blockers TEXT NOT NULL DEFAULT '',
  nextFocus TEXT NOT NULL DEFAULT '',
  createdAt TEXT NOT NULL,
  UNIQUE ("userId", "weekStart"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_growth_review_user" ON "GrowthReview"("userId");

CREATE TABLE IF NOT EXISTS "RiskAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  financialScore REAL,
  healthScore REAL,
  recreationalScore REAL,
  socialScore REAL,
  ethicalScore REAL,
  overallScore REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_risk_user" ON "RiskAssessment"("userId");

CREATE TABLE IF NOT EXISTS "ChronotypeAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  score REAL,
  type TEXT,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_chronotype_user" ON "ChronotypeAssessment"("userId");

CREATE TABLE IF NOT EXISTS "BrainDominanceAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  leftScore REAL,
  rightScore REAL,
  type TEXT,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_brain_dominance_user" ON "BrainDominanceAssessment"("userId");

CREATE TABLE IF NOT EXISTS "LearningStyleAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  visualScore REAL,
  auditoryScore REAL,
  kinestheticScore REAL,
  type TEXT,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_learning_style_user" ON "LearningStyleAssessment"("userId");

CREATE TABLE IF NOT EXISTS "CharacterStrengthsAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  creativity REAL,
  curiosity REAL,
  judgment REAL,
  loveOfLearning REAL,
  perspective REAL,
  bravery REAL,
  perseverance REAL,
  honesty REAL,
  zest REAL,
  love REAL,
  kindness REAL,
  socialIntelligence REAL,
  teamwork REAL,
  fairness REAL,
  leadership REAL,
  forgiveness REAL,
  humility REAL,
  prudence REAL,
  selfRegulation REAL,
  appreciationOfBeauty REAL,
  gratitude REAL,
  hope REAL,
  humor REAL,
  spirituality REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_character_strengths_user" ON "CharacterStrengthsAssessment"("userId");

CREATE TABLE IF NOT EXISTS "CharacterStrengthsAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "CharacterStrengthsAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_character_strengths_answer" ON "CharacterStrengthsAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "NBackAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  correct INTEGER,
  total INTEGER,
  accuracy REAL,
  hitRate REAL,
  falseAlarmRate REAL,
  dPrime REAL,
  avgResponseTime REAL,
  score REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_nback_user" ON "NBackAssessment"("userId");

CREATE TABLE IF NOT EXISTS "ProcessingSpeedAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  correct INTEGER,
  total INTEGER,
  accuracy REAL,
  avgResponseTime REAL,
  rtSd REAL,
  speedScore REAL,
  consistencyScore REAL,
  score REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_processing_speed_user" ON "ProcessingSpeedAssessment"("userId");

CREATE TABLE IF NOT EXISTS "TaskSwitchingAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  correct INTEGER,
  total INTEGER,
  accuracy REAL,
  avgResponseTime REAL,
  switchTrials INTEGER,
  repeatTrials INTEGER,
  switchAccuracy REAL,
  repeatAccuracy REAL,
  switchCost REAL,
  speedScore REAL,
  efficiencyScore REAL,
  score REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_task_switching_user" ON "TaskSwitchingAssessment"("userId");

CREATE TABLE IF NOT EXISTS "PortfolioEvidence" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  evidenceType TEXT NOT NULL DEFAULT 'project',
  evidenceUrl TEXT NOT NULL DEFAULT '',
  roleKey TEXT NOT NULL DEFAULT '',
  abilityTags TEXT NOT NULL DEFAULT '',
  monthsActive REAL NOT NULL DEFAULT 0,
  outcome TEXT NOT NULL DEFAULT '',
  sourceNote TEXT NOT NULL DEFAULT '',
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_portfolio_evidence_user" ON "PortfolioEvidence"("userId");

CREATE TABLE IF NOT EXISTS "JungianCognitiveAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  ni REAL,
  ne REAL,
  si REAL,
  se REAL,
  ti REAL,
  te REAL,
  fi REAL,
  fe REAL,
  dominant TEXT,
  secondary TEXT,
  blindSpot TEXT,
  functionOrder TEXT,
  introvertedScore REAL,
  extravertedScore REAL,
  perceivingScore REAL,
  judgingScore REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_jungian_user" ON "JungianCognitiveAssessment"("userId");

CREATE TABLE IF NOT EXISTS "JungianCognitiveAnswer" (
  id TEXT PRIMARY KEY,
  assessmentId TEXT NOT NULL,
  questionId INTEGER NOT NULL,
  dimension TEXT NOT NULL,
  score INTEGER NOT NULL,
  FOREIGN KEY ("assessmentId") REFERENCES "JungianCognitiveAssessment"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_jungian_answer" ON "JungianCognitiveAnswer"("assessmentId");

CREATE TABLE IF NOT EXISTS "CognitiveLabAssessment" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  quality TEXT,
  stroopAccuracy REAL,
  stroopScore REAL,
  sartCommission INTEGER,
  sartOmission INTEGER,
  sartScore REAL,
  reasoningAccuracy REAL,
  reasoningScore REAL,
  overallScore REAL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_cognitive_lab_user" ON "CognitiveLabAssessment"("userId");

CREATE TABLE IF NOT EXISTS "ShareProfile" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  createdAt TEXT NOT NULL,
  expiresAt TEXT,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_share_user" ON "ShareProfile"("userId");

CREATE TABLE IF NOT EXISTS "PasswordResetToken" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  tokenHash TEXT NOT NULL,
  expiresAt TEXT NOT NULL,
  used INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_password_reset_user" ON "PasswordResetToken"("userId");

CREATE TABLE IF NOT EXISTS "PlanActionProgress" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  phase TEXT NOT NULL,
  actionId TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0,
  doneAt TEXT,
  updatedAt TEXT NOT NULL,
  UNIQUE ("userId", "phase", "actionId"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "PrivacyRequest" (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  requestType TEXT NOT NULL,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  createdAt TEXT NOT NULL,
  resolvedAt TEXT
);
CREATE INDEX IF NOT EXISTS "idx_plan_action_user" ON "PlanActionProgress"("userId");

CREATE TABLE IF NOT EXISTS "CourseProgress" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  courseId TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'saved',
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  completedAt TEXT,
  baselineRating INTEGER,
  outcomeRating INTEGER,
  ratingUpdatedAt TEXT,
  reviewCount INTEGER NOT NULL DEFAULT 0,
  lastReviewedAt TEXT,
  UNIQUE ("userId", "courseId"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_course_progress_user" ON "CourseProgress"("userId");

CREATE TABLE IF NOT EXISTS "CourseLessonProgress" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  courseId TEXT NOT NULL,
  lessonId TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  completedAt TEXT,
  updatedAt TEXT NOT NULL,
  notes TEXT,
  xp INTEGER NOT NULL DEFAULT 0,
  quizCorrect INTEGER,
  quizTotal INTEGER,
  quizAttempts INTEGER,
  quizUpdatedAt TEXT,
  UNIQUE ("userId", "courseId", "lessonId"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_course_lesson_progress_user" ON "CourseLessonProgress"("userId");

CREATE TABLE IF NOT EXISTS "GrowthStory" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  tags TEXT NOT NULL DEFAULT '',
  titleEn TEXT,
  contentEn TEXT,
  tagsEn TEXT,
  reported INTEGER NOT NULL DEFAULT 0,
  hidden INTEGER NOT NULL DEFAULT 0,
  featured INTEGER NOT NULL DEFAULT 0,
  roleKey TEXT,
  createdAt TEXT NOT NULL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_growth_story_user" ON "GrowthStory"("userId");

CREATE TABLE IF NOT EXISTS "StoryReport" (
  id TEXT PRIMARY KEY,
  storyId TEXT NOT NULL,
  userId TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  UNIQUE ("storyId", "userId"),
  FOREIGN KEY ("storyId") REFERENCES "GrowthStory"("id") ON DELETE CASCADE,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_story_report_story" ON "StoryReport"("storyId");

CREATE TABLE IF NOT EXISTS "ModerationEvent" (
  id TEXT PRIMARY KEY,
  storyId TEXT NOT NULL,
  action TEXT NOT NULL,
  actor TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  FOREIGN KEY ("storyId") REFERENCES "GrowthStory"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_moderation_event_story" ON "ModerationEvent"("storyId");

CREATE TABLE IF NOT EXISTS "GrowthGoal" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  targetDate TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  completedAt TEXT,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_growth_goal_user" ON "GrowthGoal"("userId");

CREATE TABLE IF NOT EXISTS "GrowthActivity" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  day TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'growth',
  createdAt TEXT NOT NULL,
  UNIQUE ("userId", "day"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_growth_activity_user" ON "GrowthActivity"("userId");

CREATE TABLE IF NOT EXISTS "CoachMessage" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'zh',
  createdAt TEXT NOT NULL,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_coach_message_user" ON "CoachMessage"("userId", "createdAt");

CREATE TABLE IF NOT EXISTS "CoachWeeklyReport" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  weekStart TEXT NOT NULL,
  contentJson TEXT NOT NULL,
  statsJson TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  UNIQUE ("userId", "weekStart"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_coach_weekly_user" ON "CoachWeeklyReport"("userId", "weekStart");

CREATE TABLE IF NOT EXISTS "ReportUnlock" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  reportKey TEXT NOT NULL,
  token TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'checkout',
  createdAt TEXT NOT NULL,
  UNIQUE ("userId", "reportKey"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_report_unlock_user" ON "ReportUnlock"("userId", "reportKey");

CREATE TABLE IF NOT EXISTS "ValidationReview" (
  id TEXT PRIMARY KEY,
  assessmentKey TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft',
  reliability REAL,
  sampleSize INTEGER,
  retestReliability REAL,
  retestPairs INTEGER,
  sampleComposition TEXT NOT NULL DEFAULT '',
  enterpriseReady INTEGER NOT NULL DEFAULT 0,
  reviewer TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  updatedAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS "AnalyticsEvent" (
  id TEXT PRIMARY KEY,
  userId TEXT,
  event TEXT NOT NULL,
  path TEXT,
  meta TEXT,
  createdAt TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS "idx_analytics_event_created" ON "AnalyticsEvent"("event", "createdAt");
CREATE INDEX IF NOT EXISTS "idx_analytics_event_user" ON "AnalyticsEvent"("userId", "createdAt");

CREATE TABLE IF NOT EXISTS "RateLimitBucket" (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  resetAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS "SchemaMigration" (
  id TEXT PRIMARY KEY,
  appliedAt TEXT NOT NULL
);
`;

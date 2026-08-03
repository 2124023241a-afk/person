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
  updatedAt TEXT NOT NULL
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

CREATE TABLE IF NOT EXISTS "ShareProfile" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  createdAt TEXT NOT NULL,
  expiresAt TEXT,
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_share_user" ON "ShareProfile"("userId");

CREATE TABLE IF NOT EXISTS "CourseProgress" (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  courseId TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'saved',
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  UNIQUE ("userId", "courseId"),
  FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_course_progress_user" ON "CourseProgress"("userId");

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
`;

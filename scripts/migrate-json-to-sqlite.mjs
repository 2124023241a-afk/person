import { DatabaseSync } from "node:sqlite";
import { readFileSync, existsSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { SCHEMA_SQL } from "../src/lib/schema.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataPath = join(root, "data.json");
const dbPath = join(root, "dev.db");

// Fresh database from the canonical schema.
for (const suffix of ["", "-shm", "-wal"]) {
  try { unlinkSync(dbPath + suffix); } catch { /* file does not exist */ }
}
const db = new DatabaseSync(dbPath);
db.exec("PRAGMA journal_mode = WAL");
db.exec("PRAGMA foreign_keys = ON");
db.exec(SCHEMA_SQL);

if (!existsSync(dataPath)) {
  console.log("data.json not found; empty database created at", dbPath);
  db.close();
  process.exit(0);
}

const store = JSON.parse(readFileSync(dataPath, "utf-8"));

const insertUser = db.prepare(
  `INSERT OR IGNORE INTO "User" (id, name, email, password, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)`
);

const repos = [
  {
    table: "BigFiveAssessment",
    answerTable: "BigFiveAnswer",
    cols: ["openness", "conscientiousness", "extraversion", "agreeableness", "neuroticism"],
    dataKey: "bigFiveAssessments",
    answerKey: "bigFiveAnswers",
    answerCols: [],
  },
  {
    table: "MIAssessment",
    answerTable: "MIAnswer",
    cols: ["linguistic", "logicalMathematical", "spatial", "musical", "bodilyKinesthetic", "interpersonal", "intrapersonal", "naturalistic"],
    dataKey: "miAssessments",
    answerKey: "miAnswers",
    answerCols: [],
  },
  {
    table: "CognitiveAssessment",
    answerTable: "CognitiveAnswer",
    cols: ["logicScore", "logicTime", "logicCorrect", "logicTotal", "memorySpan", "memoryCorrect", "memoryTotal", "speedScore", "speedCorrect", "speedTotal", "overallScore", "iqEstimate"],
    dataKey: "cognitiveAssessments",
    answerKey: "cognitiveAnswers",
    answerCols: ["time"],
  },
];

let users = 0;
for (const u of store.users || []) {
  insertUser.run(u.id, u.name, u.email, u.password, u.createdAt || new Date().toISOString(), u.updatedAt || u.createdAt || new Date().toISOString());
  users++;
}

let assessments = 0;
let answers = 0;

for (const repo of repos) {
  const insertCols = ["id", "userId", "createdAt", "completed", "quality", ...repo.cols];
  const insertAssessment = db.prepare(
    `INSERT OR IGNORE INTO "${repo.table}" (${insertCols.map((c) => `"${c}"`).join(", ")}) VALUES (${insertCols.map(() => "?").join(", ")})`
  );
  const answerInsertCols = ["id", "assessmentId", "questionId", "dimension", "score", ...repo.answerCols];
  const insertAnswer = db.prepare(
    `INSERT OR IGNORE INTO "${repo.answerTable}" (${answerInsertCols.map((c) => `"${c}"`).join(", ")}) VALUES (${answerInsertCols.map(() => "?").join(", ")})`
  );

  for (const a of store[repo.dataKey] || []) {
    insertAssessment.run(
      a.id, a.userId, a.createdAt, a.completed ? 1 : 0,
      a.quality != null ? JSON.stringify(a.quality) : null,
      ...repo.cols.map((c) => (a[c] === undefined ? null : a[c]))
    );
    assessments++;
  }
  for (const ans of store[repo.answerKey] || []) {
    insertAnswer.run(ans.id, ans.assessmentId, ans.questionId, ans.dimension, ans.score, ...repo.answerCols.map((c) => (ans[c] === undefined ? null : ans[c])));
    answers++;
  }
}

db.close();
console.log(`Migrated data.json -> ${dbPath}`);
console.log(`  users: ${users}, assessments: ${assessments}, answers: ${answers}`);

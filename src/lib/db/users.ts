import { createHash, randomBytes } from "node:crypto";
import { generateId } from "../id.ts";
import { sqlite } from "../sqlite.ts";
import { transaction } from "../assessment-repo.ts";
import type { NewUser, UserRecord } from "../db.ts";

type Row = Record<string, unknown>;

function mapUser(r: Row | undefined): UserRecord | null {
  if (!r) return null;
  return {
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    plan: String(r.plan || "free") === "pro" ? "pro" : "free",
    password: String(r.password),
    createdAt: String(r.createdAt),
    updatedAt: String(r.updatedAt),
    trialEndsAt: r.trialEndsAt ? String(r.trialEndsAt) : null,
    stripeCustomerId: r.stripeCustomerId ? String(r.stripeCustomerId) : null,
    stripeSubscriptionId: r.stripeSubscriptionId ? String(r.stripeSubscriptionId) : null,
    stripeStatus: r.stripeStatus ? String(r.stripeStatus) : null,
    creemCustomerId: r.creemCustomerId ? String(r.creemCustomerId) : null,
    creemSubscriptionId: r.creemSubscriptionId ? String(r.creemSubscriptionId) : null,
    creemStatus: r.creemStatus ? String(r.creemStatus) : null,
    referralCode: r.referralCode ? String(r.referralCode) : null,
    referredBy: r.referredBy ? String(r.referredBy) : null,
    normsOptIn: Boolean(r.normsOptIn) || r.normsOptIn === 1,
    sessionVersion: Number(r.sessionVersion) || 0,
    goalRoleKey: r.goalRoleKey ? String(r.goalRoleKey) : null,
  };
}

export function createUserRepo() {
  const userInsert = sqlite.prepare(
    `INSERT INTO "User" (id, name, email, password, createdAt, updatedAt, referralCode, referredBy) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const userByEmail = sqlite.prepare(`SELECT * FROM "User" WHERE email = ?`);
  const userById = sqlite.prepare(`SELECT * FROM "User" WHERE id = ?`);
  const userByReferralCode = sqlite.prepare(`SELECT * FROM "User" WHERE referralCode = ?`);
  const userByStripeCustomer = sqlite.prepare(`SELECT * FROM "User" WHERE stripeCustomerId = ?`);
  const userByCreemCustomer = sqlite.prepare(`SELECT * FROM "User" WHERE creemCustomerId = ?`);
  const userSetReferralCode = sqlite.prepare(`UPDATE "User" SET referralCode = ?, updatedAt = ? WHERE id = ?`);
  const userReferralCount = sqlite.prepare(`SELECT COUNT(*) AS c FROM "User" WHERE referredBy = ?`);
  const userSetNormsOptIn = sqlite.prepare(`UPDATE "User" SET normsOptIn = ?, updatedAt = ? WHERE id = ?`);
  const userNormsOptInCount = sqlite.prepare(`SELECT COUNT(*) AS c FROM "User" WHERE normsOptIn = 1`);
  const userList = sqlite.prepare(`SELECT * FROM "User" ORDER BY createdAt DESC LIMIT 500`);
  const userUpdatePassword = sqlite.prepare(`UPDATE "User" SET password = ?, updatedAt = ? WHERE id = ?`);
  const userSetGoal = sqlite.prepare(`UPDATE "User" SET goalRoleKey = ?, updatedAt = ? WHERE id = ?`);
  const userBumpSessionVersion = sqlite.prepare(
    `UPDATE "User" SET sessionVersion = sessionVersion + 1, updatedAt = ? WHERE id = ?`
  );
  const userUpdatePlan = sqlite.prepare(`UPDATE "User" SET plan = ?, updatedAt = ? WHERE id = ?`);
  const userStartTrial = sqlite.prepare(`UPDATE "User" SET plan = 'pro', trialEndsAt = ?, updatedAt = ? WHERE id = ?`);
  const userSetStripe = sqlite.prepare(
    `UPDATE "User" SET stripeCustomerId = ?, stripeSubscriptionId = ?, stripeStatus = ?, updatedAt = ? WHERE id = ?`
  );
  const userSetSubscription = sqlite.prepare(
    `UPDATE "User" SET plan = ?, stripeSubscriptionId = ?, stripeStatus = ?, trialEndsAt = NULL, updatedAt = ? WHERE id = ?`
  );
  const userSetCreem = sqlite.prepare(
    `UPDATE "User" SET creemCustomerId = ?, creemSubscriptionId = ?, creemStatus = ?, updatedAt = ? WHERE id = ?`
  );
  const userSetCreemSubscription = sqlite.prepare(
    `UPDATE "User" SET plan = ?, creemSubscriptionId = ?, creemStatus = ?, trialEndsAt = NULL, updatedAt = ? WHERE id = ?`
  );

  return {
    findById(id: string) {
      return mapUser(userById.get(id) as Row | undefined);
    },
    findByEmail(email: string) {
      return mapUser(userByEmail.get(email) as Row | undefined);
    },
    findByReferralCode(code: string) {
      return mapUser(userByReferralCode.get(code) as Row | undefined);
    },
    referralCount(userId: string) {
      return (userReferralCount.get(userId) as Row).c as number;
    },
    ensureReferralCode(userId: string): string {
      const user = mapUser(userById.get(userId) as Row | undefined);
      if (user?.referralCode) return user.referralCode;
      const code = generateId().slice(0, 8).toUpperCase();
      userSetReferralCode.run(code, new Date().toISOString(), userId);
      return code;
    },
    findByStripeCustomer(customerId: string) {
      return mapUser(userByStripeCustomer.get(customerId) as Row | undefined);
    },
    findByCreemCustomer(customerId: string) {
      return mapUser(userByCreemCustomer.get(customerId) as Row | undefined);
    },
    list() {
      return (userList.all() as Row[]).map((row) => mapUser(row)).filter((u): u is UserRecord => Boolean(u));
    },
    create(user: NewUser): UserRecord {
      const id = generateId();
      const now = new Date().toISOString();
      const referralCode = generateId().slice(0, 8).toUpperCase();
      userInsert.run(id, user.name, user.email, user.password, user.createdAt || now, now, referralCode, user.referredBy || null);
      return {
        ...user,
        id,
        plan: "free",
        createdAt: user.createdAt || now,
        updatedAt: now,
        trialEndsAt: null,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        stripeStatus: null,
        creemCustomerId: null,
        creemSubscriptionId: null,
        creemStatus: null,
        referralCode,
        referredBy: user.referredBy || null,
        normsOptIn: false,
        sessionVersion: 0,
        goalRoleKey: null,
      };
    },
    setNormsOptIn(userId: string, optIn: boolean) {
      userSetNormsOptIn.run(optIn ? 1 : 0, new Date().toISOString(), userId);
    },
    countNormsOptIn() {
      return (userNormsOptInCount.get() as Row).c as number;
    },
    updatePassword(userId: string, password: string) {
      userUpdatePassword.run(password, new Date().toISOString(), userId);
    },
    setGoal(userId: string, roleKey: string | null) {
      userSetGoal.run(roleKey, new Date().toISOString(), userId);
    },
    bumpSessionVersion(userId: string) {
      userBumpSessionVersion.run(new Date().toISOString(), userId);
    },
    updatePlan(userId: string, plan: "free" | "pro") {
      userUpdatePlan.run(plan, new Date().toISOString(), userId);
    },
    startTrial(userId: string, days = 7) {
      const endsAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
      userStartTrial.run(endsAt, new Date().toISOString(), userId);
      return endsAt;
    },
    setStripe(userId: string, customerId: string | null, subscriptionId: string | null, status: string | null) {
      userSetStripe.run(customerId, subscriptionId, status, new Date().toISOString(), userId);
    },
    setSubscription(userId: string, plan: "free" | "pro", subscriptionId: string | null, status: string | null) {
      userSetSubscription.run(plan, subscriptionId, status, new Date().toISOString(), userId);
    },
    setCreem(userId: string, customerId: string | null, subscriptionId: string | null, status: string | null) {
      userSetCreem.run(customerId, subscriptionId, status, new Date().toISOString(), userId);
    },
    setCreemSubscription(userId: string, plan: "free" | "pro", subscriptionId: string | null, status: string | null) {
      userSetCreemSubscription.run(plan, subscriptionId, status, new Date().toISOString(), userId);
    },
    remove(userId: string) {
      transaction(() => {
        const pairs = [
          ["BigFiveAnswer", "BigFiveAssessment"],
          ["MIAnswer", "MIAssessment"],
          ["CognitiveAnswer", "CognitiveAssessment"],
          ["ValuesAnswer", "ValuesAssessment"],
          ["EQAnswer", "EQAssessment"],
          ["CapabilityAnswer", "CapabilityAssessment"],
          ["MBTIAnswer", "MBTIAssessment"],
        ["ResilienceAnswer", "ResilienceAssessment"],
        ["CharacterStrengthsAnswer", "CharacterStrengthsAssessment"],
      ] as const;
        for (const [answerTable, assessmentTable] of pairs) {
          sqlite
            .prepare(`DELETE FROM "${answerTable}" WHERE assessmentId IN (SELECT id FROM "${assessmentTable}" WHERE userId = ?)`)
            .run(userId);
          sqlite.prepare(`DELETE FROM "${assessmentTable}" WHERE userId = ?`).run(userId);
        }
        sqlite.prepare(`DELETE FROM "CourseProgress" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CourseLessonProgress" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthGoal" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthActivity" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "LifestyleAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "DecisionAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CriticalThinkingAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "DiscAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "SjtAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "WellbeingAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "InterpersonalAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "RiskAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CognitiveLabAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "ChronotypeAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "BrainDominanceAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "LearningStyleAssessment" WHERE userId = ?`).run(userId);
      sqlite.prepare(`DELETE FROM "FinancialAssessment" WHERE userId = ?`).run(userId);
      sqlite.prepare(`DELETE FROM "NBackAssessment" WHERE userId = ?`).run(userId);
      sqlite.prepare(`DELETE FROM "ProcessingSpeedAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "TaskSwitchingAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "JungianCognitiveAnswer" WHERE assessmentId IN (SELECT id FROM "JungianCognitiveAssessment" WHERE userId = ?)`).run(userId);
        sqlite.prepare(`DELETE FROM "JungianCognitiveAssessment" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "PortfolioEvidence" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "CoachMessage" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthStory" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "StoryReport" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "GrowthReview" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "ShareProfile" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "PasswordResetToken" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "PlanActionProgress" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "AnalyticsEvent" WHERE userId = ?`).run(userId);
        sqlite.prepare(`DELETE FROM "User" WHERE id = ?`).run(userId);
      });
    },
  };
}

export function createPasswordResetRepo() {
  const resetTokenInsert = sqlite.prepare(
    `INSERT INTO "PasswordResetToken" (id, userId, tokenHash, expiresAt, used, createdAt) VALUES (?, ?, ?, ?, 0, ?)`
  );
  const resetTokenByHash = sqlite.prepare(
    `SELECT * FROM "PasswordResetToken" WHERE tokenHash = ? AND used = 0 ORDER BY createdAt DESC LIMIT 1`
  );
  const resetTokenMarkUsed = sqlite.prepare(
    `UPDATE "PasswordResetToken" SET used = 1 WHERE id = ?`
  );

  return {
    create(userId: string) {
      const token = randomBytes(32).toString("hex");
      const tokenHash = createHash("sha256").update(token).digest("hex");
      const now = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
      resetTokenInsert.run(generateId(), userId, tokenHash, expiresAt, now);
      return { token, expiresAt };
    },
    findValid(token: string) {
      const tokenHash = createHash("sha256").update(token).digest("hex");
      const row = resetTokenByHash.get(tokenHash) as Row | undefined;
      if (!row) return null;
      if (new Date(String(row.expiresAt)).getTime() <= Date.now()) return null;
      return { id: String(row.id), userId: String(row.userId) };
    },
    markUsed(id: string) {
      resetTokenMarkUsed.run(id);
    },
  };
}

// API-level end-to-end smoke test. Requires the app to be running.
// Usage: node scripts/e2e-smoke.mjs [baseUrl]
import { CRITICAL_THINKING_QUESTIONS } from "../src/lib/questions/critical-thinking.ts";
import { DISC_ITEMS } from "../src/lib/questions/disc.ts";
await import("../src/lib/rate-limit.ts");
const { sqlite } = await import("../src/lib/sqlite.ts");
sqlite.exec('DELETE FROM "RateLimitBucket"');

const base = process.argv[2] || process.env.E2E_BASE_URL || "http://localhost:3005";
const email = `e2e-${Date.now()}@example.com`;
const password = "password123";

async function req(path, options = {}, cookie = "") {
  const headers = { ...(options.headers || {}) };
  if (cookie) headers.Cookie = cookie;
  if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
  const res = await fetch(base + path, { ...options, headers });
  return res;
}

function assert(condition, label) {
  if (!condition) throw new Error("FAILED: " + label);
  console.log("PASS:", label);
}

const reg = await req("/api/register", {
  method: "POST",
  body: JSON.stringify({ name: "E2E Smoke", email, password }),
});
let cookie = (reg.headers.get("set-cookie") || "").split(";")[0];
assert(reg.status === 201 && Boolean(cookie), "register and session cookie");

const badReg = await req("/api/register", {
  method: "POST",
  body: JSON.stringify({ name: "Short Password", email: `short-${email}`, password: "short" }),
});
assert(badReg.status === 400, "short password rejected at register");

const invite = await req("/api/growth/invite", {}, cookie);
const inviteData = await invite.json();
assert(invite.status === 200 && inviteData.code && String(inviteData.url).includes("ref="), "invite link");

const weekly = await req("/api/growth/coach/weekly", {}, cookie);
const weeklyData = await weekly.json();
assert(
  weekly.status === 200 &&
  weeklyData.current?.weekStart &&
  weeklyData.current?.content?.summary?.zh &&
  Array.isArray(weeklyData.history),
  "coach weekly report generated"
);

const checkin = await req("/api/growth/coach/checkin", {}, cookie);
const checkinData = await checkin.json();
assert(checkin.status === 200 && checkinData.checkin?.due, "coach check-in due");

const unlockCheckout = await req("/api/report/unlock/checkout", {
  method: "POST",
  body: JSON.stringify({ reportKey: "integrated" }),
}, cookie);
const unlockData = await unlockCheckout.json();
assert(
  unlockCheckout.status === 200 &&
  (unlockData.unlocked === true || unlockData.url || unlockData.fallback),
  "report unlock checkout"
);

const refEmail = `e2e-ref-${Date.now()}@example.com`;
const refReg = await req("/api/register", {
  method: "POST",
  body: JSON.stringify({ name: "Referral Friend", email: refEmail, password, ref: inviteData.code }),
});
const refCookie = (refReg.headers.get("set-cookie") || "").split(";")[0];
assert(refReg.status === 201 && Boolean(refCookie), "referral register");
const refMe = await (await req("/api/me", {}, refCookie)).json();
const inviterMe = await (await req("/api/me", {}, cookie)).json();
assert(refMe.isTrial === true && inviterMe.isTrial === true, "referral trial rewards");
await req("/api/user", { method: "DELETE" }, refCookie);

const monthly = await req("/api/growth/monthly", {}, cookie);
const monthlyData = await monthly.json();
assert(monthly.status === 200 && typeof monthlyData.activeDays === "number", "monthly report");

const validation = await req("/api/validation", {}, "");
const validationData = await validation.json();
assert(validation.status === 200 && Array.isArray(validationData.items), "public validation API exposes evidence");
const norms = await req("/api/norms", {}, "");
const normsData = await norms.json();
assert(norms.status === 200 && typeof normsData.contributors === "number", "public norms API exposes contributor count");

const adminForbidden = await req("/api/admin/stories", {}, cookie);
assert(adminForbidden.status === 403, "admin routes reject non-moderators");

const shareCreate = await req("/api/share", { method: "POST" }, cookie);
const shareData = await shareCreate.json();
assert(shareCreate.status === 200 && shareData.share?.expiresAt, "share link create with expiry");
const publicShare = await req(shareData.share.url, {}, "");
assert(publicShare.status === 200, "public share page reads without auth");
const shareDelete = await req("/api/share", { method: "DELETE" }, cookie);
assert(shareDelete.status === 200, "share link revoke");

const badCt = await req("/api/assessment/critical-thinking", {
  method: "POST",
  body: JSON.stringify({
    answers: CRITICAL_THINKING_QUESTIONS.map((q, i) => ({ questionId: i === 0 ? 999 : q.id, option: 0 })),
  }),
}, cookie);
assert(badCt.status === 400, "assessment rejects forged question ids");

const activity = await req("/api/growth/activity", { method: "POST" }, cookie);
assert(activity.status === 200, "growth activity touch");

const coachJa = await req("/api/growth/coach", {
  method: "POST",
  body: JSON.stringify({ question: "今週は何をすべきですか？", lang: "ja" }),
}, cookie);
const coachJaData = await coachJa.json();
assert(coachJa.status === 200 && coachJaData.answer?.ja, "coach Japanese answer");

const ctAnswers = CRITICAL_THINKING_QUESTIONS.map((q) => ({ questionId: q.id, option: q.correct }));
const ct = await req("/api/assessment/critical-thinking", {
  method: "POST",
  body: JSON.stringify({ answers: ctAnswers }),
}, cookie);
const ctData = await ct.json();
assert(ct.status === 200 && ctData.overallScore === 100, "critical thinking submit + score");

const ctReport = await (await req("/api/assessment/critical-thinking/latest", {}, cookie)).json();
assert(ctReport.current?.overallScore === 100, "critical thinking report");

const discAnswers = DISC_ITEMS.map((item) => ({ itemId: item.id, side: "left" }));
const disc = await req("/api/assessment/disc", {
  method: "POST",
  body: JSON.stringify({ answers: discAnswers }),
}, cookie);
assert(disc.status === 200, "disc submit");

const financial = await req("/api/assessment/financial", {
  method: "POST",
  body: JSON.stringify({
    emergencyFundMonths: 6,
    savingsRatePercent: 20,
    debtToIncomePercent: 30,
    monthlySurplusPercent: 20,
    incomeStability: 4,
    budgetTracking: 4,
    insuranceCoverage: 4,
    contingencyPlan: 4,
    financialStress: 2,
    investmentDiversification: 4,
    longTermPlan: 4,
    retirementPlanning: 4,
  }),
}, cookie);
const financialData = await financial.json();
assert(financial.status === 200 && financialData.financialHealthIndex > 50, "financial health submit + score");

const lesson = await req("/api/growth/courses/product-management/lessons/start", {
  method: "POST",
  body: JSON.stringify({ completed: true }),
}, cookie);
assert(lesson.status === 200, "course lesson completion");

const progress = await (await req("/api/growth/progress", {}, cookie)).json();
assert(progress.lessonProgress?.["product-management"]?.completed === 1, "course progress");
assert(progress.reviewsDue?.some((item) => item.courseId === "product-management"), "course review due surfaced");

const quiz = await req("/api/growth/courses/product-management/lessons/start", {
  method: "POST",
  body: JSON.stringify({ quizCorrect: 1, quizTotal: 1, quizAttempts: 1 }),
}, cookie);
const quizData = await quiz.json();
assert(quiz.status === 200 && quizData.quiz?.correct === 1 && quizData.quiz.attempts === 1, "lesson quiz result saved");

const ratingPost = await req("/api/growth/courses/product-management/rating", {
  method: "POST",
  body: JSON.stringify({ kind: "baseline", value: 2 }),
}, cookie);
const ratingPostData = await ratingPost.json();
assert(ratingPost.status === 200 && ratingPostData.baselineRating === 2, "course baseline rating saved");
const courseAfterRating = await (await req("/api/growth/courses/product-management", {}, cookie)).json();
assert(courseAfterRating.baselineRating === 2, "course detail reads saved baseline rating");
const outcomePost = await req("/api/growth/courses/product-management/rating", {
  method: "POST",
  body: JSON.stringify({ kind: "outcome", value: 4 }),
}, cookie);
assert(outcomePost.status === 200, "course outcome rating saved");
const courseAfterOutcome = await (await req("/api/growth/courses/product-management", {}, cookie)).json();
assert(courseAfterOutcome.outcomeRating === 4 && courseAfterOutcome.baselineRating === 2, "course detail reads both saved ratings");
const review = await req("/api/growth/courses/product-management/review", { method: "POST" }, cookie);
const reviewData = await review.json();
assert(review.status === 200 && reviewData.reviewCount === 1 && reviewData.mastery?.score != null, "course review round recorded");
const courseAfterReview = await (await req("/api/growth/courses/product-management", {}, cookie)).json();
assert(courseAfterReview.reviewCount === 1 && courseAfterReview.mastery?.score != null, "course detail reads review round and mastery");

const plan = await (await req("/api/plan", {}, cookie)).json();
assert(plan.plan?.phases?.length === 3 && plan.done && typeof plan.isPro === "boolean", "personal plan");

const exportRes = await req("/api/user/export", {}, cookie);
const exportData = await exportRes.json();
assert(exportRes.status === 200 && Array.isArray(exportData.growth?.courseProgress), "data export");
assert(Array.isArray(exportData.assessments?.financial), "export includes financial assessments");
assert(Array.isArray(exportData.growth?.coachMessages), "export includes coach messages");
assert(Array.isArray(exportData.growth?.coachWeeklyReports), "export includes coach weekly reports");
assert(Array.isArray(exportData.growth?.reportUnlocks), "export includes report unlocks");

const restore = await req("/api/user/restore", {
  method: "POST",
  body: JSON.stringify({ growth: { goals: [], courseProgress: exportData.growth.courseProgress, reviews: [], activity: [], stories: [], coachMessages: exportData.growth.coachMessages || [], coachWeeklyReports: exportData.growth.coachWeeklyReports || [], reportUnlocks: exportData.growth.reportUnlocks || [] } }),
}, cookie);
assert(restore.status === 200, "data restore");

const logout = await req("/api/logout", { method: "POST" }, cookie);
assert(logout.status === 200, "logout");
const meAfterLogout = await req("/api/me", {}, cookie);
assert(meAfterLogout.status === 401, "logout revokes the session");
const relogin = await req("/api/login", { method: "POST", body: JSON.stringify({ email, password }) });
const freshCookie = (relogin.headers.get("set-cookie") || "").split(";")[0];
assert(relogin.status === 200 && Boolean(freshCookie), "re-login after logout");
cookie = freshCookie;

const del = await req("/api/user", { method: "DELETE" }, cookie);
assert(del.status === 200, "account delete");
const me = await req("/api/me", {}, cookie);
assert(me.status === 401, "session invalidated after delete");

console.log("\nE2E smoke passed:", base);

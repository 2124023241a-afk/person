import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
await import("../src/lib/rate-limit.ts");
const { sqlite } = await import("../src/lib/sqlite.ts");
sqlite.exec('DELETE FROM "RateLimitBucket"');

const base = process.env.E2E_BASE_URL || "http://localhost:3005";
const email = `ui-${Date.now()}@example.com`;
const password = "password123";

function assert(condition, label) {
  if (!condition) throw new Error("FAILED: " + label);
  console.log("PASS:", label);
}

function findChromium() {
  if (process.env.PLAYWRIGHT_EXECUTABLE_PATH && existsSync(process.env.PLAYWRIGHT_EXECUTABLE_PATH)) {
    return process.env.PLAYWRIGHT_EXECUTABLE_PATH;
  }
  const baseDir = join(process.env.LOCALAPPDATA || "", "ms-playwright");
  if (!existsSync(baseDir)) return undefined;
  for (const dir of readdirSync(baseDir)) {
    if (!dir.startsWith("chromium-")) continue;
    for (const rel of ["chrome-win64/chrome.exe", "chrome-win/chrome.exe"]) {
      const candidate = join(baseDir, dir, rel);
      if (existsSync(candidate)) return candidate;
    }
  }
  return undefined;
}

const reg = await fetch(`${base}/api/register`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "UI Smoke", email, password }),
});
const setCookie = reg.headers.get("set-cookie") || "";
const token = setCookie.split(";")[0].split("=")[1];
assert(reg.status === 201 && Boolean(token), "register and session cookie");

const shareRes = await fetch(`${base}/api/share`, {
  method: "POST",
  headers: { Cookie: `auth-token=${token}` },
});
const shareData = await shareRes.json();
assert(shareRes.status === 200 && shareData.share?.token, "create share token for team workbench");

const browser = await chromium.launch({ executablePath: findChromium(), headless: true });
try {
  const context = await browser.newContext();
  await context.addCookies([{ name: "auth-token", value: token, domain: "localhost", path: "/" }]);
  await context.addInitScript(() => {
    if (window.location.origin === "http://localhost:3005") {
      localStorage.setItem("mindquest-onboarding-done", "1");
    }
  });
  const page = await context.newPage();

  await page.goto(`${base}/`);
  await page.waitForLoadState("networkidle");
  assert((await page.locator("h1").count()) === 1, "landing page has one primary heading");
  assert((await page.locator("[data-landing-report-preview]").count()) === 1, "landing hero includes the report preview");

  await page.goto(`${base}/dashboard`);
  await page.waitForLoadState("networkidle");
  assert(
    (await page.locator("[data-dashboard-primary]").count()) === 1,
    "dashboard exposes one primary next action"
  );
  await page.goto(`${base}/profile`);
  await page.waitForLoadState("networkidle");
  assert(
    (await page.locator("[data-profile-empty]").count()) === 1,
    "empty profile explains the first assessment path"
  );
  await page.goto(`${base}/dashboard`);
  await page.waitForLoadState("networkidle");
  await page.click('a[href="/pricing"]');
  await page.waitForURL("**/pricing");
  await page.waitForLoadState("networkidle");

  const headerText = await page.locator("header").innerText();
  assert(headerText.includes("退出登录"), "logged-in header keeps sign out on pricing");
  assert(!headerText.includes("免费开始"), "pricing header does not show sign-up CTA");
  assert(
    headerText.includes("仪表盘") &&
      headerText.includes("测评中心") &&
      headerText.includes("成长") &&
      headerText.includes("个人档案"),
    "logged-in header keeps the four core destinations"
  );
  assert(!headerText.includes("平台证据"), "logged-in header keeps secondary destinations out of the main nav");
  const cookieStillValid = await page.evaluate(() => document.cookie.includes("auth-token="));
  const meStatus = await page.evaluate(async () => (await fetch("/api/me")).status);
  assert(cookieStillValid && meStatus === 200, "session survives membership navigation");

  const hydrationErrors = [];
  page.on("pageerror", (err) => {
    if (/hydrat/i.test(String(err))) hydrationErrors.push(String(err));
  });
  page.on("console", (msg) => {
    if (msg.type() === "error" && /hydrat/i.test(msg.text())) hydrationErrors.push(msg.text());
  });
  for (const path of [
    "/profile",
    "/growth",
    "/growth/courses/product-management",
    "/growth/courses/product-management/lesson/start",
    "/report/integrated",
    "/report/store",
    "/report/talent",
    "/report/preview",
    "/methodology",
    "/evidence",
    "/assessments/guide",
    "/assessments/big-five",
    "/assessments/character-strengths",
    "/assessments/jungian",
    "/pricing",
    "/enterprise",
    "/enterprise/preview",
    "/enterprise/team",
    "/assessment/n-back/take",
    "/assessment/processing-speed/take",
    "/assessment/task-switching/take",
    "/assessment/cognitive-lab/take",
    "/sitemap.xml",
    "/robots.txt",
  ]) {
    await page.goto(`${base}${path}`);
    await page.waitForLoadState("networkidle");
  }
  assert(hydrationErrors.length === 0, "profile, growth, courses, reports, evidence, and objective task pages render without hydration errors: " + hydrationErrors.join(" | "));

  await page.goto(`${base}/enterprise/team`);
  await page.waitForLoadState("networkidle");
  await page.fill("input#share-links", `${base}/share/${shareData.share.token}`);
  await page.press("input#share-links", "Enter");
  await page.waitForSelector("text=UI Smoke", { timeout: 10000 });
  assert(true, "team workbench loads a candidate from a share link");

  await fetch(`${base}/api/user`, { method: "DELETE", headers: { Cookie: `auth-token=${token}` } });
  console.log("\nUI smoke passed:", base);
} finally {
  await browser.close();
}

import test from "node:test";
import assert from "node:assert/strict";
import {
  buildCoachPrompt,
  callCoachLLM,
  getCoachLLMConfig,
} from "../src/lib/coach-llm.ts";

const CONTEXT = {
  question: "What should I do this week?",
  lang: "en",
  history: [
    { role: "user", content: "How should I improve my gaps?" },
    { role: "assistant", content: "Start with one recommended course." },
  ],
  plan: {
    phaseTitleEn: "Foundation",
    phaseTitleZh: "建立基础",
    nextActionEn: "Start a recommended course",
    nextActionZh: "开始一门推荐课程",
    doneCount: 1,
    totalCount: 12,
  },
  lastReview: {
    wentWell: "Finished the dashboard",
    blockers: null,
    nextFocus: "Practice conflict resolution",
    daysSince: 8,
  },
  weeklyReports: [
    {
      weekStart: "2026-08-10",
      summaryEn: "Active 4 days, finished one goal.",
      summaryZh: "活跃 4 天，完成 1 个目标。",
      focusEn: "Practice conflict resolution",
      focusZh: "练习冲突处理",
      activeDays: 4,
      goalsDone: 1,
      lessonsDone: 2,
      coursesDone: 1,
      planDone: 2,
      planTotal: 12,
    },
  ],
  completion: 4,
  streak: 3,
  strengths: ["Analytical Thinking"],
  gaps: ["Conflict Resolution"],
  topRole: {
    nameEn: "Data Analyst",
    nameZh: "数据分析师",
    fitScore: 82,
    directionsEn: ["Build a portfolio project"],
    directionsZh: ["做一个小项目"],
  },
  courses: [{ titleEn: "Data Storytelling", titleZh: "数据叙事" }],
  courseRatings: [],
  activeGoals: ["Finish the dashboard"],
  inProgressCourse: null,
  resilience: null,
  lifestyle: null,
  wellbeing: null,
  interpersonal: null,
  decision: null,
  sjt: null,
  characterStrengths: null,
};

test("coach llm: config is disabled without an API key", () => {
  assert.equal(getCoachLLMConfig({}), null);
  assert.equal(getCoachLLMConfig({ COACH_LLM_API_KEY: "   " }), null);
});

test("coach llm: config fills base url and model defaults", () => {
  const config = getCoachLLMConfig({ COACH_LLM_API_KEY: "secret" });
  assert.deepEqual(config, {
    apiKey: "secret",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
  });
});

test("coach llm: config accepts custom endpoint and model", () => {
  const config = getCoachLLMConfig({
    COACH_LLM_API_KEY: "secret",
    COACH_LLM_BASE_URL: "https://llm.example.com/v1/",
    COACH_LLM_MODEL: "coach-model",
  });
  assert.equal(config?.baseUrl, "https://llm.example.com/v1");
  assert.equal(config?.model, "coach-model");
});

test("coach llm: prompt includes the question, language, and profile data", () => {
  const prompt = buildCoachPrompt(CONTEXT);
  assert.match(prompt.system, /Answer in English/);
  assert.match(prompt.user, /What should I do this week\?/);
  assert.match(prompt.user, /"coreAssessmentCompletion": "4\/6"/);
  assert.match(prompt.user, /"growthStreakDays": 3/);
  assert.match(prompt.user, /Analytical Thinking/);
  assert.match(prompt.user, /"conversationHistory"/);
  assert.match(prompt.user, /"personalPlan"/);
  assert.match(prompt.user, /"lastWeeklyReview"/);
  assert.match(prompt.user, /"courseRatings"/);
  assert.match(prompt.user, /"weeklyReportMemory"/);
  assert.match(prompt.user, /Practice conflict resolution/);
  assert.match(prompt.system, /conversation history/);
});

test("coach llm: Japanese prompt includes the full assessment context", () => {
  const prompt = buildCoachPrompt({
    ...CONTEXT,
    lang: "ja",
    cognitiveLab: { overallScore: 72, stroopScore: 78, sartScore: 64, reasoningScore: 75 },
    risk: { overallScore: 58, financialScore: 60, healthScore: 50, recreationalScore: 70, socialScore: 55, ethicalScore: 40 },
    criticalThinking: { overallScore: 66, assumptions: 75, deductions: 60, inferences: 70, arguments: 50 },
    disc: { dominant: "D", secondary: "I", balance: 45, d: 70, i: 60, s: 40, c: 30 },
    chronotype: { type: "evening", score: 28 },
    brainDominance: { type: "balanced", leftScore: 48, rightScore: 52 },
    learningStyle: { type: "mixed", visualScore: 70, auditoryScore: 65, kinestheticScore: 60 },
    characterStrengths: {
      top: [{ labelEn: "Creativity", labelZh: "创造力", labelJa: "創造性", score: 88 }],
      growth: [{ labelEn: "Self-Regulation", labelZh: "自我调节", labelJa: "自己調整", score: 42 }],
    },
  });
  assert.match(prompt.system, /Answer in Japanese/);
  assert.match(prompt.user, /"cognitiveLab"/);
  assert.match(prompt.user, /"sartScore": 64/);
  assert.match(prompt.user, /"criticalThinking"/);
  assert.match(prompt.user, /"disc"/);
  assert.match(prompt.user, /"chronotype"/);
  assert.match(prompt.user, /"brainDominance"/);
  assert.match(prompt.user, /"learningStyle"/);
  assert.match(prompt.user, /"characterStrengths"/);
  assert.match(prompt.user, /Creativity/);
});

test("coach llm: returns the first assistant message on success", async () => {
  let calledUrl = "";
  let calledBody = "";
  const fetchImpl = async (url, init) => {
    calledUrl = url;
    calledBody = init.body;
    return {
      ok: true,
      json: async () => ({ choices: [{ message: { content: "Focus on one small project task this week." } }] }),
    };
  };
  const content = await callCoachLLM({
    apiKey: "secret",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    question: CONTEXT.question,
    lang: "en",
    context: CONTEXT,
    fetchImpl,
  });
  assert.equal(content, "Focus on one small project task this week.");
  assert.equal(calledUrl, "https://api.openai.com/v1/chat/completions");
  const payload = JSON.parse(calledBody);
  assert.equal(payload.model, "gpt-4o-mini");
  assert.equal(payload.messages[0].role, "system");
  assert.match(payload.messages[1].content, /User profile data/);
});

test("coach llm: non-ok responses fall back to null", async () => {
  const fetchImpl = async () => ({ ok: false, json: async () => ({}) });
  const content = await callCoachLLM({
    apiKey: "secret",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    question: "Any question",
    lang: "zh",
    context: CONTEXT,
    fetchImpl,
  });
  assert.equal(content, null);
});

test("coach llm: malformed responses fall back to null", async () => {
  const fetchImpl = async () => ({ ok: true, json: async () => ({ choices: [] }) });
  const content = await callCoachLLM({
    apiKey: "secret",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    question: "Any question",
    lang: "zh",
    context: CONTEXT,
    fetchImpl,
  });
  assert.equal(content, null);
});

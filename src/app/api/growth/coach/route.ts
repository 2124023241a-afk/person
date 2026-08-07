import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { callCoachLLM, getCoachLLMConfig } from "@/lib/coach-llm";
import { buildCoachContext, loadCoachState } from "@/lib/coach-state";
import { buildCoachAnswer, buildCoachSuggestions } from "@/lib/coach-reply";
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

  const state = loadCoachState(session.id, question, lang);
  const coachConfig = getCoachLLMConfig(process.env);
  const coachContext = buildCoachContext(state);
  let llmAnswer: string | null = null;
  if (coachConfig) {
    llmAnswer = await callCoachLLM({ ...coachConfig, question, lang, context: coachContext });
  }
  let answer = buildCoachAnswer(state);
  if (llmAnswer) answer = { en: llmAnswer, zh: llmAnswer, ja: llmAnswer };
  const suggestions = buildCoachSuggestions();

  db.coachMessages.add(session.id, "user", question, lang);
  db.coachMessages.add(session.id, "assistant", lang === "en" ? answer.en : lang === "ja" ? answer.ja : answer.zh, lang);

  return NextResponse.json({ answer, suggestions, conversation: db.coachMessages.list(session.id, 20) });
}

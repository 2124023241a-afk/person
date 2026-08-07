import { getSession } from "@/lib/auth";
import { validateLikertAnswers, type LikertBankItem, type ValidatedLikertAnswer } from "@/lib/answer-validation";
import type { AnswerRow, SavedAssessment } from "@/lib/assessment-repo";
import { trackEvent } from "@/lib/analytics";
import {
  buildHistoryBody,
  buildLatestBody,
  type Field,
  type QualityMode,
} from "@/lib/route-shaping";
import { checkResponseQuality } from "@/lib/norms";
import { averageDimensions } from "@/lib/scoring";
import { NextResponse } from "next/server";

type Row = Record<string, unknown>;

interface Repo<T> {
  findLatest(userId: string): T | null;
  findAll(userId: string): T[];
}

interface SaveRepo<T> extends Repo<T> {
  save(assessment: Row, answers: AnswerRow[]): SavedAssessment;
  update(id: string, changes: Row): void;
}

export function asNumber(value: unknown): number {
  return Number(value);
}

export function asString(value: unknown): string {
  return String(value);
}

export function asZeroFallback(value: unknown): unknown {
  return value || 0;
}

export interface HistoryHandlerOptions<T> {
  repo: Pick<Repo<T>, "findAll">;
  fields: Field[];
  limit?: number;
  responseKey?: "assessments" | "items";
  countKey?: "count" | "total";
  includeHasMore?: boolean;
}

export function historyHandler<T>(options: HistoryHandlerOptions<T>) {
  const { repo } = options;
  return async function GET(): Promise<NextResponse> {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json(buildHistoryBody(repo.findAll(session.id), options));
  };
}

export interface LatestHandlerOptions<T> {
  repo: Repo<T>;
  fields: Field[];
  quality?: QualityMode;
  recordQuality?: QualityMode;
  emptyOnMissing?: boolean;
}

export function latestHandler<T>(options: LatestHandlerOptions<T>) {
  const { repo } = options;
  return async function GET(): Promise<NextResponse> {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const current = repo.findLatest(session.id);
    if (!current && !options.emptyOnMissing) {
      return NextResponse.json({ error: "No assessment" }, { status: 404 });
    }
    const all = repo.findAll(session.id);
    const previous = all[1] ?? null;
    const { body } = buildLatestBody(current, previous, all.length, options);
    return NextResponse.json(body);
  };
}

export interface LikertSubmitHandlerOptions<T> {
  repo: SaveRepo<T>;
  questions: LikertBankItem[];
  dimensions: Array<{ key: string }>;
  min?: number;
  max?: number;
  excludeAttentionChecks?: boolean;
  eventKey?: string;
  extra?: (body: Row) => Row;
  respond?: (saved: SavedAssessment, quality: unknown, scores: Row) => Row;
}

export function likertSubmitHandler<T>(options: LikertSubmitHandlerOptions<T>) {
  const {
    repo,
    questions,
    dimensions,
    min = 1,
    max = 5,
    excludeAttentionChecks = false,
    eventKey,
    extra,
    respond,
  } = options;

  return async function POST(req: Request): Promise<NextResponse> {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    let body: Row = {};
    try {
      body = (await req.json()) as Row;
    } catch {
      body = {};
    }
    const { answers } = body as { answers?: unknown };
    const validated = validateLikertAnswers(answers, questions, min, max);
    if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
    const items: ValidatedLikertAnswer[] = validated.items;
    const dims = dimensions.map((d) => d.key);
    const quality = checkResponseQuality(items, dims);
    const scoredItems = excludeAttentionChecks ? items.filter((a) => !a.attentionCheck) : items;
    const avg = averageDimensions(scoredItems, dims);
    const saved = repo.save(
      { userId: session.id, completed: false, quality, ...avg, ...(extra ? extra(body) : {}) },
      items
    );
    repo.update(saved.id, { completed: true });
    if (eventKey) trackEvent("assessment_completed", { userId: session.id, meta: { assessment: eventKey } });
    const payload = respond ? respond(saved, quality, avg) : { id: saved.id, quality };
    return NextResponse.json(payload);
  };
}

import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import type { EvidenceType } from "@/lib/db/portfolio";
import { NextResponse } from "next/server";

const EVIDENCE_TYPES: EvidenceType[] = ["project", "certification", "publication", "artefact", "work-sample"];

function cleanString(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function cleanTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((tag) => typeof tag === "string" ? tag.trim().slice(0, 40) : "")
    .filter(Boolean)
    .slice(0, 12);
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ items: db.portfolio.list(session.id) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const title = cleanString(body?.title, 120);
  if (!title) return NextResponse.json({ error: "Title is required" }, { status: 400 });
  const evidenceType = EVIDENCE_TYPES.includes(body?.evidenceType) ? body.evidenceType as EvidenceType : "project";
  const monthsActive = Number(body?.monthsActive);
  const item = db.portfolio.create({
    userId: session.id,
    title,
    description: cleanString(body?.description, 1200),
    evidenceType,
    evidenceUrl: cleanString(body?.evidenceUrl, 500),
    roleKey: cleanString(body?.roleKey, 40),
    abilityTags: cleanTags(body?.abilityTags),
    monthsActive: Number.isFinite(monthsActive) ? Math.max(0, Math.min(120, monthsActive)) : 0,
    outcome: cleanString(body?.outcome, 400),
    sourceNote: cleanString(body?.sourceNote, 400),
  });
  return NextResponse.json({ item }, { status: 201 });
}

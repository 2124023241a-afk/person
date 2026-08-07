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

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const monthsActive = Number(body?.monthsActive);
  const item = db.portfolio.update(id, session.id, {
    title: cleanString(body?.title, 120) || undefined,
    description: cleanString(body?.description, 1200),
    evidenceType: EVIDENCE_TYPES.includes(body?.evidenceType) ? body.evidenceType as EvidenceType : undefined,
    evidenceUrl: cleanString(body?.evidenceUrl, 500),
    roleKey: cleanString(body?.roleKey, 40),
    abilityTags: cleanTags(body?.abilityTags),
    monthsActive: Number.isFinite(monthsActive) ? Math.max(0, Math.min(120, monthsActive)) : undefined,
    outcome: cleanString(body?.outcome, 400),
    sourceNote: cleanString(body?.sourceNote, 400),
  });
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const removed = db.portfolio.remove(id, session.id);
  if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}

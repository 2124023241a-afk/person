import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { isModerator } from "@/lib/moderator";
import { buildValidationItems, VALIDATION_CATALOG } from "@/lib/validation";
import type { ValidationStatus } from "@/lib/db/validation";
import { getValidationSnapshot } from "@/lib/validation-stats";

const STATUSES: ValidationStatus[] = ["draft", "needs_data", "reviewed", "expert_reviewed"];

export async function GET() {
  const session = await getSession();
  if (!isModerator(session)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const snapshot = getValidationSnapshot();
  return NextResponse.json({
    items: buildValidationItems(snapshot.samples, db.validation.list(), snapshot.retest),
  });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!isModerator(session)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await req.json().catch(() => null);
  const key = typeof body?.assessmentKey === "string" ? body.assessmentKey : "";
  if (!VALIDATION_CATALOG.some((item) => item.key === key)) {
    return NextResponse.json({ error: "Unknown assessment" }, { status: 400 });
  }
  const status = STATUSES.includes(body?.status) ? body.status as ValidationStatus : "";
  if (!status) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const reliability = body?.reliability == null ? null : Number(body.reliability);
  if (reliability != null && (reliability < 0 || reliability > 1)) {
    return NextResponse.json({ error: "Reliability must be 0-1" }, { status: 400 });
  }
  const sampleSize = body?.sampleSize == null ? null : Number(body.sampleSize);
  const retestReliability = body?.retestReliability == null ? null : Number(body.retestReliability);
  if (retestReliability != null && (retestReliability < -1 || retestReliability > 1)) {
    return NextResponse.json({ error: "Retest reliability must be -1 to 1" }, { status: 400 });
  }
  const retestPairs = body?.retestPairs == null ? null : Number(body.retestPairs);
  const sampleComposition = typeof body?.sampleComposition === "string" ? body.sampleComposition.trim().slice(0, 200) : "";
  const enterpriseReady = body?.enterpriseReady === true;
  const reviewer = typeof body?.reviewer === "string" ? body.reviewer.trim().slice(0, 80) : "";
  const notes = typeof body?.notes === "string" ? body.notes.trim().slice(0, 500) : "";
  const saved = db.validation.upsert({
    assessmentKey: key,
    status,
    reliability: reliability != null && Number.isFinite(reliability) ? reliability : null,
    sampleSize: sampleSize != null && Number.isFinite(sampleSize) && sampleSize >= 0 ? Math.round(sampleSize) : null,
    retestReliability: retestReliability != null && Number.isFinite(retestReliability) ? retestReliability : null,
    retestPairs: retestPairs != null && Number.isFinite(retestPairs) && retestPairs >= 0 ? Math.round(retestPairs) : null,
    sampleComposition,
    enterpriseReady,
    reviewer,
    notes,
  });
  return NextResponse.json({ item: saved });
}

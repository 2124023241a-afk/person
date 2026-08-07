import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { computeDiscScores, DiscAnswerInput } from "@/lib/disc-score";
import { DISC_ITEMS } from "@/lib/questions/disc";
import { checkForcedChoiceQuality } from "@/lib/norms";
import { validateChoiceAnswers } from "@/lib/answer-validation";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const answers = Array.isArray(body?.answers) ? (body.answers as DiscAnswerInput[]) : [];
  const validated = validateChoiceAnswers(
    answers,
    DISC_ITEMS.map((item) => ({ id: item.id })),
    (a) => (Number.isInteger(Number(a.itemId)) ? Number(a.itemId) : null),
    (a) => a.side === "left" || a.side === "right"
  );
  if (!validated.ok) return NextResponse.json({ error: validated.error }, { status: 400 });
  const items = validated.items.map((a) => ({
    itemId: Number(a.itemId),
    side: String(a.side) as "left" | "right",
  }));
  const scores = computeDiscScores(items);
  const quality = checkForcedChoiceQuality(items.map((a) => a.side));
  const saved = db.disc.save({
    ...scores,
    userId: session.id,
    quality: quality.valid
      ? null
      : JSON.stringify({
          valid: false,
          warnings: quality.warnings,
          lowVarianceDimensions: [],
          attentionChecksFailed: 0,
          contradictoryDimensions: [],
        }),
  });
  return NextResponse.json({ id: saved.id, dominant: saved.dominant });
}

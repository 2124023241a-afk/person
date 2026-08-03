import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { checkResponseQuality } from "@/lib/norms";
import { averageDimensions } from "@/lib/scoring";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { answers } = await req.json();
  if (!answers || !Array.isArray(answers) || answers.length !== 40) return NextResponse.json({ error: "40 answers required" }, { status: 400 });

  const dims = ["linguistic","logicalMathematical","spatial","musical","bodilyKinesthetic","interpersonal","intrapersonal","naturalistic"];
  const quality = checkResponseQuality(answers, dims);
  const aid = db.mi.save({ userId: session.id, completed: false, quality }, answers);
  const avg = averageDimensions(answers, dims);
  db.mi.update(aid.id, { completed: true, ...avg });
  return NextResponse.json({ id: aid.id, quality });
}

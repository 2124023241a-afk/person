import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = db.users.findById(session.id);
  if (user?.plan === "pro" && user.trialEndsAt && new Date(user.trialEndsAt).getTime() > Date.now()) {
    return NextResponse.json({ alreadyActive: true, endsAt: user.trialEndsAt });
  }

  const endsAt = db.users.startTrial(session.id);
  return NextResponse.json({ endsAt });
}

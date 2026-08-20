import { getSession } from "@/lib/auth";
import { db, effectivePlan } from "@/lib/db";
import { isModeratorEmail } from "@/lib/moderator";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const effective = effectivePlan(user);
  return NextResponse.json({
    id: session.id,
    name: session.name,
    email: session.email,
    plan: effective.plan,
    isTrial: effective.trial,
    trialEndsAt: user?.trialEndsAt ?? null,
    stripeStatus: user?.stripeStatus ?? null,
    creemStatus: user?.creemStatus ?? null,
    isModerator: Boolean(user && isModeratorEmail(user.email, process.env.MODERATOR_EMAILS || "")),
  });
}

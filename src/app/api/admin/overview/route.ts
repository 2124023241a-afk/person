import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, effectivePlan } from "@/lib/db";
import { isModerator } from "@/lib/moderator";

const STRIPE_ACTIVE = new Set(["active", "trialing", "past_due"]);

export async function GET() {
  const session = await getSession();
  if (!isModerator(session)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const users = db.users.list();
  const stats = {
    total: users.length,
    pro: 0,
    trial: 0,
    free: 0,
    stripeActive: 0,
    creemActive: 0,
    normsContributors: 0,
  };

  for (const user of users) {
    const effective = effectivePlan(user);
    if (effective.trial) stats.trial += 1;
    else if (effective.plan === "pro") stats.pro += 1;
    else stats.free += 1;
    if (user.stripeSubscriptionId && STRIPE_ACTIVE.has(user.stripeStatus || "")) {
      stats.stripeActive += 1;
    }
    if (user.creemSubscriptionId && STRIPE_ACTIVE.has(user.creemStatus || "")) {
      stats.creemActive += 1;
    }
    if (user.normsOptIn) stats.normsContributors += 1;
  }

  const recent = users.slice(0, 100).map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    plan: effectivePlan(user).plan,
    isTrial: effectivePlan(user).trial,
    stripeStatus: user.stripeStatus,
    creemStatus: user.creemStatus,
    trialEndsAt: user.trialEndsAt,
    createdAt: user.createdAt,
  }));

  return NextResponse.json({ stats, recent });
}

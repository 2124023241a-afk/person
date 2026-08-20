import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { getStripe } from "@/lib/stripe";
import { creemPortalUrl } from "@/lib/creem";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  if (user?.creemSubscriptionId) {
    return NextResponse.json({ url: creemPortalUrl() });
  }
  const stripe = getStripe();
  if (!stripe || !user?.stripeCustomerId) {
    return NextResponse.json({ fallback: true });
  }

  const origin = new URL(req.url).origin;
  const portal = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${origin}/pricing`,
  });
  trackEvent("billing_portal_opened", { userId: session.id });
  return NextResponse.json({ url: portal.url });
}

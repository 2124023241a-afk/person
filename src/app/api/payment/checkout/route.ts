import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { getStripe, stripeConfigured } from "@/lib/stripe";
import { buildCheckoutUrl } from "@/lib/creem";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  const trialActive = Boolean(user?.trialEndsAt && new Date(user.trialEndsAt).getTime() > Date.now());
  if (user?.plan === "pro" && !trialActive) return NextResponse.json({ alreadyPro: true });

  const creemCheckout = process.env.CREEM_CHECKOUT_PRO;
  if (creemCheckout && user) {
    const url = buildCheckoutUrl(creemCheckout, { userId: user.id });
    trackEvent("checkout_started", { userId: user.id, meta: { provider: "creem", trial: trialActive } });
    return NextResponse.json({ url });
  }

  if (!stripeConfigured()) {
    const url = process.env.PRO_CHECKOUT_URL;
    return NextResponse.json(url ? { url } : { fallback: true });
  }

  const stripe = getStripe();
  if (!stripe) return NextResponse.json({ fallback: true });

  const origin = new URL(req.url).origin;
  const sessionConfig = {
    mode: "subscription",
    line_items: [{ price: process.env.STRIPE_PRICE_ID!, quantity: 1 }],
    success_url: `${origin}/pricing?checkout=success`,
    cancel_url: `${origin}/pricing`,
    client_reference_id: user?.id,
    customer_email: user?.email,
    allow_promotion_codes: true,
    metadata: { userId: user?.id || "" },
    subscription_data: trialActive && user?.trialEndsAt
      ? { trial_end: Math.floor(new Date(user.trialEndsAt).getTime() / 1000) }
      : undefined,
  };

  const checkout = await stripe.checkout.sessions.create(sessionConfig);
  trackEvent("checkout_started", { userId: user?.id, meta: { trial: trialActive } });
  return NextResponse.json({ url: checkout.url });
}

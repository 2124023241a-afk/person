import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, effectivePlan } from "@/lib/db";
import { getStripe, stripeConfigured } from "@/lib/stripe";
import { trackEvent } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/creem";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const reportKey = typeof body?.reportKey === "string" ? body.reportKey.trim() : "";
  if (!["integrated"].includes(reportKey)) {
    return NextResponse.json({ error: "Invalid report key" }, { status: 400 });
  }

  const user = db.users.findById(session.id);
  const alreadyUnlocked =
    effectivePlan(user).plan === "pro" || Boolean(db.reportUnlocks.find(session.id, reportKey));
  if (alreadyUnlocked) return NextResponse.json({ unlocked: true, reportKey });

  const creemCheckout = process.env.CREEM_REPORT_CHECKOUT_URL;
  if (creemCheckout && user) {
    const url = buildCheckoutUrl(creemCheckout, {
      userId: user.id,
      reportKey,
    });
    trackEvent("report_checkout_started", { userId: user.id, meta: { reportKey, provider: "creem" } });
    return NextResponse.json({ url });
  }

  if (stripeConfigured() && process.env.REPORT_PRICE_ID) {
    const stripe = getStripe();
    if (stripe) {
      const origin = new URL(req.url).origin;
      const checkout = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: [{ price: process.env.REPORT_PRICE_ID, quantity: 1 }],
        success_url: `${origin}/report/integrated?unlocked=success`,
        cancel_url: `${origin}/report/integrated`,
        client_reference_id: user?.id,
        customer_email: user?.email,
        metadata: { userId: user?.id || "", reportKey },
      });
      trackEvent("report_checkout_started", { userId: user?.id, meta: { reportKey } });
      return NextResponse.json({ url: checkout.url });
    }
  }

  const url = process.env.REPORT_CHECKOUT_URL;
  if (url) return NextResponse.json({ url });
  return NextResponse.json({ fallback: true, reportKey });
}

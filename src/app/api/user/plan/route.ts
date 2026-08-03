import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const activationKey = process.env.PRO_ACTIVATION_KEY;
  if (!activationKey) {
    return NextResponse.json({ error: "Activation is not configured on this server." }, { status: 503 });
  }

  const { activationCode } = await req.json() as { activationCode?: string };
  if (!activationCode || activationCode !== activationKey) {
    return NextResponse.json({ error: "Invalid activation code" }, { status: 403 });
  }

  db.users.updatePlan(session.id, "pro");
  return NextResponse.json({ plan: "pro" });
}

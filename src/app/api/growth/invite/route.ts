import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const code = db.users.ensureReferralCode(session.id);
  const count = db.users.referralCount(session.id);
  return NextResponse.json({ code, count, url: `/register?ref=${code}` });
}

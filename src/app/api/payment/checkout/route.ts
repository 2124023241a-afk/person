import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  if (user?.plan === "pro") return NextResponse.json({ alreadyPro: true });
  const url = process.env.PRO_CHECKOUT_URL;
  return NextResponse.json(url ? { url } : { fallback: true });
}

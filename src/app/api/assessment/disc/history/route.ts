import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, DiscRecord } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const all = db.disc.findAll(session.id);
  const items = all.map((r: DiscRecord) => ({
    id: r.id,
    dominant: r.dominant,
    d: r.d,
    i: r.i,
    s: r.s,
    c: r.c,
    balance: r.balance,
    createdAt: r.createdAt,
  }));
  return NextResponse.json({ items, total: items.length });
}

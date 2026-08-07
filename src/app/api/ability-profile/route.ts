import { getSession } from "@/lib/auth";
import { buildAbilityProfileForUser } from "@/lib/ability-profile";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(buildAbilityProfileForUser(session.id));
}

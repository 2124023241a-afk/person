import crypto from "crypto";
import { NextResponse } from "next/server";
import { trackEvent } from "@/lib/analytics";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { resolveShareExpiry } from "@/lib/share";

const EXPIRES_MS = 90 * 24 * 60 * 60 * 1000;

function publicShare(share: { token: string; createdAt: string; expiresAt: string | null }) {
  return {
    token: share.token,
    url: `/share/${share.token}`,
    createdAt: share.createdAt,
    expiresAt: resolveShareExpiry(share),
  };
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const share = db.shareProfiles.findByUser(session.id);
  return NextResponse.json({ share: share ? publicShare(share) : null });
}

export async function POST() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const token = crypto.randomBytes(24).toString("base64url");
  const expiresAt = new Date(Date.now() + EXPIRES_MS).toISOString();
  const share = db.shareProfiles.upsert(session.id, token, expiresAt);
  trackEvent("share_created", { userId: session.id });
  return NextResponse.json({ share: publicShare(share) });
}

export async function DELETE() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  db.shareProfiles.deleteByUser(session.id);
  return NextResponse.json({ success: true });
}

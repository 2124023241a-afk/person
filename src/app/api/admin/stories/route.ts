import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { isModeratorEmail } from "@/lib/moderator";

const ACTIONS = ["hide", "restore", "clear", "feature", "unfeature"] as const;

async function isModeratorSession() {
  const session = await getSession();
  if (!session) return false;
  const user = db.users.findById(session.id);
  return Boolean(user && isModeratorEmail(user.email, process.env.MODERATOR_EMAILS || ""));
}

export async function GET(req: Request) {
  if (!await isModeratorSession()) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const url = new URL(req.url);
  const viewParam = url.searchParams.get("view");
  const view = viewParam === "reported" || viewParam === "hidden" ? viewParam : "all";
  const limit = Math.min(200, Math.max(1, Number(url.searchParams.get("limit")) || 50));
  const offset = Math.max(0, Number(url.searchParams.get("offset")) || 0);

  const counts = db.growthStories.counts();
  const stories = db.growthStories.adminList(limit, offset, view);

  const items = stories.map((s) => {
    const user = db.users.findById(s.userId);
    return {
      id: s.id,
      title: s.title,
      content: s.content,
      titleEn: s.titleEn,
      contentEn: s.contentEn,
      reported: s.reported,
      hidden: s.hidden,
      featured: s.featured,
      createdAt: s.createdAt,
      user: user ? { name: user.name, email: user.email } : null,
      lastEvent: s.lastEvent,
      eventCount: s.eventCount,
    };
  });

  return NextResponse.json({
    stories: items,
    total: counts[view],
    counts,
    limit,
    offset,
    view,
  });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session || !(await isModeratorSession())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  const action = ACTIONS.includes(body?.action) ? body.action : "";
  if (!id || !action) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const actor = session?.email ?? "unknown";
  const story =
    action === "hide" ? db.growthStories.setHidden(id, true, actor) :
    action === "restore" ? db.growthStories.setHidden(id, false, actor) :
    action === "feature" ? db.growthStories.setFeatured(id, true) :
    action === "unfeature" ? db.growthStories.setFeatured(id, false) :
    db.growthStories.resetReports(id, actor);
  if (!story) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const events = db.moderationEvents.listByStory(story.id);
  return NextResponse.json({
    story: {
      id: story.id,
      hidden: story.hidden,
      featured: story.featured,
      reported: story.reported,
      lastEvent: events[0] ?? null,
      eventCount: events.length,
    },
  });
}

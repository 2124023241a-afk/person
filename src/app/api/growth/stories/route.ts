import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db, GrowthStoryRecord } from "@/lib/db";

interface PublicStory {
  id: string;
  title: string;
  content: string;
  tags: string;
  titleEn?: string | null;
  contentEn?: string | null;
  tagsEn?: string | null;
  roleKey: string | null;
  author: string;
  createdAt: string;
  isSample?: boolean;
  featured?: boolean;
}

const SEED_STORIES: PublicStory[] = [
  {
    id: "seed-1",
    title: "从“不知道自己适合什么”到产品经理",
    content: "我用了三个月完成六项测评，发现自己的优势在沟通、规划与逻辑推理。按照人才档案的建议，我先报了产品管理基础课，同时在一个真实项目里练习需求优先级。半年后我转岗成功，现在每周都会复盘一次自己的成长路径。",
    tags: "转岗, 产品, 自我认知",
    titleEn: "From unclear direction to product manager",
    contentEn: "I finished all six assessments over three months and saw my strengths in communication, planning, and logical reasoning. Following the talent profile, I took a product management course and practiced prioritization on a real project. Half a year later I switched roles successfully, and now I review my growth path every week.",
    tagsEn: "career change, product, self-awareness",
    roleKey: "product-manager",
    author: "MindQuest",
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    isSample: true,
    featured: true,
  },
  {
    id: "seed-2",
    title: "用数据分析课程补上自己的短板",
    content: "测评显示我的数字推理是成长空间。我没有逃避，而是选了 SQL 与数据可视化课程，每天完成一个小练习。三个月后我能在工作中独立产出分析看板，老板开始把数据相关任务交给我。",
    tags: "数据, 短板, 行动",
    titleEn: "Closing my gap with a data analysis course",
    contentEn: "The assessment showed numerical reasoning as my growth area. Instead of avoiding it, I chose an SQL and visualization course and completed one small exercise every day. Three months later I could build analysis dashboards at work, and my manager started assigning me data tasks.",
    tagsEn: "data, growth area, action",
    roleKey: "data-analyst",
    author: "MindQuest",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    isSample: true,
    featured: true,
  },
  {
    id: "seed-3",
    title: "通过教练式沟通提升团队协作",
    content: "我一直觉得自己沟通还行，但测评显示冲突处理需要提升。我学习教练式沟通后，开始用提问代替指责，团队开会的气氛明显变好。成长不是改变自己，而是补齐关键环节。",
    tags: "沟通, 团队, 教练",
    titleEn: "Improving team collaboration through coaching communication",
    contentEn: "I thought my communication was fine, but the assessment showed conflict handling needed work. After learning coaching-style communication, I started asking questions instead of blaming, and the atmosphere in team meetings clearly improved. Growth isn't about changing who you are; it's about fixing the key links.",
    tagsEn: "communication, team, coaching",
    roleKey: "people-manager",
    author: "MindQuest",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    isSample: true,
    featured: true,
  },
];

function maskAuthor(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "Anonymous";
  return Array.from(trimmed)[0] + "**";
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit")) || 50));
  const offset = Math.max(0, Number(url.searchParams.get("offset")) || 0);
  const stored = db.growthStories.list(limit, offset);
  const total = db.growthStories.count();
  const stories: PublicStory[] = stored.map((s: GrowthStoryRecord) => {
    const user = db.users.findById(s.userId);
    return {
      id: s.id,
      title: s.title,
      content: s.content,
      tags: s.tags,
      titleEn: s.titleEn,
      contentEn: s.contentEn,
      tagsEn: s.tagsEn,
      roleKey: s.roleKey,
      featured: s.featured,
      author: user ? maskAuthor(user.name) : "Anonymous",
      createdAt: s.createdAt,
    };
  });
  const fallback = stories.length === 0 && offset === 0 ? SEED_STORIES : stories;
  return NextResponse.json({ stories: fallback, total, limit, offset });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";
  const tags = typeof body?.tags === "string" ? body.tags.trim() : "";
  const titleEn = typeof body?.titleEn === "string" && body.titleEn.trim() ? body.titleEn.trim() : undefined;
  const contentEn = typeof body?.contentEn === "string" && body.contentEn.trim() ? body.contentEn.trim() : undefined;
  const tagsEn = typeof body?.tagsEn === "string" && body.tagsEn.trim() ? body.tagsEn.trim() : undefined;
  const roleKey = typeof body?.roleKey === "string" && body.roleKey ? body.roleKey : null;
  if (!title || !content) return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  if (
    title.length > 120 || content.length > 5000 || tags.length > 200 ||
    (titleEn?.length || 0) > 120 || (contentEn?.length || 0) > 5000 || (tagsEn?.length || 0) > 200
  ) {
    return NextResponse.json({ error: "Content too long" }, { status: 400 });
  }
  const story = db.growthStories.create({
    userId: session.id,
    title,
    content,
    tags,
    titleEn,
    contentEn,
    tagsEn,
    roleKey: roleKey || undefined,
  });
  return NextResponse.json({
    story: {
      id: story.id,
      title: story.title,
      content: story.content,
      tags: story.tags,
      titleEn: story.titleEn,
      contentEn: story.contentEn,
      tagsEn: story.tagsEn,
      roleKey: story.roleKey,
      author: maskAuthor(session.name),
      createdAt: story.createdAt,
    },
    streak: db.growthActivities.streak(session.id),
  });
}

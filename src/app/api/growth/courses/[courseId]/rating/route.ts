import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { COURSE_LIBRARY } from "@/lib/courses";

export async function POST(req: Request, context: RouteContext<"/api/growth/courses/[courseId]/rating">) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { courseId } = await context.params;
  if (!COURSE_LIBRARY.some((course) => course.id === courseId)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const body = await req.json().catch(() => null);
  const kind = body?.kind === "outcome" ? "outcome" : body?.kind === "baseline" ? "baseline" : null;
  const value = Number(body?.value);
  if (!kind || !Number.isInteger(value) || value < 1 || value > 5) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
  const record = db.courseProgress.setRating(session.id, courseId, kind, value);
  return NextResponse.json({
    baselineRating: record?.baselineRating ?? null,
    outcomeRating: record?.outcomeRating ?? null,
    ratingUpdatedAt: record?.ratingUpdatedAt ?? null,
  });
}

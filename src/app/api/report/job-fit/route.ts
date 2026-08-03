import { getSession } from "@/lib/auth";
import { recommendCourses } from "@/lib/courses";
import { computeJobFit } from "@/lib/job-fit";
import { buildIntegratedInput } from "@/lib/report-input";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const report = computeJobFit(buildIntegratedInput(session.id));
  return NextResponse.json({ ...report, courses: recommendCourses(report) });
}

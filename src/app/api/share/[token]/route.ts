import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { computeJobFit, RoleFit } from "@/lib/job-fit";
import { buildIntegratedInput } from "@/lib/report-input";

function publicRoleFit(r: RoleFit) {
  return {
    role: {
      key: r.role.key,
      nameEn: r.role.nameEn,
      nameZh: r.role.nameZh,
      taglineEn: r.role.taglineEn,
      taglineZh: r.role.taglineZh,
      summaryEn: r.role.summaryEn,
      summaryZh: r.role.summaryZh,
      directionsEn: r.role.directionsEn,
      directionsZh: r.role.directionsZh,
    },
    fitScore: r.fitScore,
    coverage: r.coverage,
    strengths: r.strengths,
    gaps: r.gaps,
  };
}

export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const share = db.shareProfiles.findByToken(token);
  const valid = share && (!share.expiresAt || share.expiresAt >= new Date().toISOString());
  if (!valid) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const user = db.users.findById(share.userId);
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const report = computeJobFit(buildIntegratedInput(user.id));
  return NextResponse.json({
    profile: { name: user.name, sharedAt: share.createdAt },
    report: {
      completion: report.completion,
      readiness: report.readiness,
      topRole: report.topRole ? publicRoleFit(report.topRole) : null,
      roles: report.roles.slice(0, 6).map(publicRoleFit),
      enterpriseSummaryEn: report.enterpriseSummaryEn,
      enterpriseSummaryZh: report.enterpriseSummaryZh,
      directionsEn: report.directionsEn,
      directionsZh: report.directionsZh,
    },
  });
}

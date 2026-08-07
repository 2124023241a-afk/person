import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { computeJobFit, RoleFit } from "@/lib/job-fit";
import { JOB_ROLE_JA } from "@/lib/job-fit-ja";
import { buildIntegratedInput } from "@/lib/report-input";
import { isShareExpired } from "@/lib/share";

function publicRoleFit(r: RoleFit) {
  const ja = JOB_ROLE_JA[r.role.key];
  return {
    role: {
      key: r.role.key,
      nameEn: r.role.nameEn,
      nameZh: r.role.nameZh,
      nameJa: ja?.nameJa || r.role.nameEn,
      taglineEn: r.role.taglineEn,
      taglineZh: r.role.taglineZh,
      taglineJa: ja?.taglineJa || r.role.taglineEn,
      summaryEn: r.role.summaryEn,
      summaryZh: r.role.summaryZh,
      summaryJa: ja?.summaryJa || r.role.summaryEn,
      directionsEn: r.role.directionsEn,
      directionsZh: r.role.directionsZh,
      directionsJa: ja?.directionsJa || r.role.directionsEn,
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
  const valid = share && !isShareExpired(share);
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
      enterpriseSummaryJa: report.enterpriseSummaryJa,
      directionsEn: report.directionsEn,
      directionsZh: report.directionsZh,
      directionsJa: report.directionsJa,
    },
  });
}

import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { buildIntegratedInput } from "@/lib/report-input";
import { buildIntegratedReport } from "@/lib/integrated";
import { computeJobFit } from "@/lib/job-fit";
import { avgPct, summarizeScore } from "@/lib/overview";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = db.users.findById(session.id);
  const input = buildIntegratedInput(session.id);
  const integrated = buildIntegratedReport(input);
  const jobFit = computeJobFit(input);

  const bfAll = db.bigFive.findAll(session.id);
  const miAll = db.mi.findAll(session.id);
  const valuesAll = db.values.findAll(session.id);
  const eqAll = db.eq.findAll(session.id);
  const capAll = db.capability.findAll(session.id);
  const cogAll = db.cognitive.findAll(session.id);
  const mbti = db.mbti.findAll(session.id)[0] || null;
  const progress = db.courseProgress.list(session.id);
  const share = db.shareProfiles.findByUser(session.id);

  const bfScore = (r: Record<string, number>) => avgPct([r.openness, r.conscientiousness, r.extraversion, r.agreeableness, r.neuroticism]);
  const miScore = (r: Record<string, number>) => avgPct([r.linguistic, r.logicalMathematical, r.spatial, r.musical, r.bodilyKinesthetic, r.interpersonal, r.intrapersonal, r.naturalistic]);
  const valuesScore = (r: Record<string, number>) => avgPct([r.selfDirection, r.stimulation, r.hedonism, r.achievement, r.power, r.security, r.conformity, r.tradition, r.benevolence, r.universalism]);
  const eqScore = (r: Record<string, number>) => avgPct([r.selfAwareness, r.emotionRegulation, r.empathy, r.communication, r.conflictResolution, r.collaboration]);
  const capScore = (r: Record<string, number>) => avgPct([r.strength, r.endurance, r.flexibility, r.coordination, r.vocabulary, r.expression, r.comprehension, r.planning, r.focus, r.collaboration, r.adaptability]);

  const rows = [
    { key: "bigFive", labelEn: "Big Five Personality", labelZh: "大五人格", current: bfAll[0] ? bfScore(bfAll[0] as unknown as Record<string, number>) : null, previous: bfAll[1] ? bfScore(bfAll[1] as unknown as Record<string, number>) : null, href: "/report/big-five/latest" },
    { key: "multipleIntelligence", labelEn: "Multiple Intelligences", labelZh: "多元智能", current: miAll[0] ? miScore(miAll[0] as unknown as Record<string, number>) : null, previous: miAll[1] ? miScore(miAll[1] as unknown as Record<string, number>) : null, href: "/report/multiple-intelligence/latest" },
    { key: "values", labelEn: "Values & Motivation", labelZh: "价值观与动机", current: valuesAll[0] ? valuesScore(valuesAll[0] as unknown as Record<string, number>) : null, previous: valuesAll[1] ? valuesScore(valuesAll[1] as unknown as Record<string, number>) : null, href: "/report/values/latest" },
    { key: "eq", labelEn: "Emotional & Social", labelZh: "情绪与社交", current: eqAll[0] ? eqScore(eqAll[0] as unknown as Record<string, number>) : null, previous: eqAll[1] ? eqScore(eqAll[1] as unknown as Record<string, number>) : null, href: "/report/eq/latest" },
    { key: "capability", labelEn: "Capability Profile", labelZh: "综合能力档案", current: capAll[0] ? capScore(capAll[0] as unknown as Record<string, number>) : null, previous: capAll[1] ? capScore(capAll[1] as unknown as Record<string, number>) : null, href: "/report/capability/latest" },
    { key: "cognitive", labelEn: "Cognitive Ability", labelZh: "认知能力", current: cogAll[0] ? (cogAll[0].overallScore || 0) : null, previous: cogAll[1] ? (cogAll[1].overallScore || 0) : null, href: "/report/cognitive/latest" },
  ];

  const assessments = rows.map((row) => {
    if (row.current === null) {
      return { key: row.key, labelEn: row.labelEn, labelZh: row.labelZh, done: false, score: 0, trend: null, level: "low" as const, href: row.href };
    }
    return { key: row.key, labelEn: row.labelEn, labelZh: row.labelZh, done: true, ...summarizeScore(row.current, row.previous), href: row.href };
  });

  return NextResponse.json({
    user: { name: user?.name || session.name, email: session.email, plan: user?.plan || "free" },
    completion: { sixDone: integrated.completion, mbtiDone: Boolean(mbti) },
    overallScore: integrated.overallScore,
    pillars: integrated.pillars.map((p) => ({ key: p.key, score: p.available ? p.score : 0, available: p.available })),
    assessments,
    mbti: mbti ? { type: mbti.type } : null,
    talent: jobFit.roles.slice(0, 3).map((r) => ({ key: r.role.key, nameEn: r.role.nameEn, nameZh: r.role.nameZh, fitScore: r.fitScore })),
    growth: {
      inProgress: progress.filter((p) => p.status === "in-progress").length,
      done: progress.filter((p) => p.status === "done").length,
      saved: progress.filter((p) => p.status === "saved").length,
    },
    shareActive: Boolean(share),
  });
}

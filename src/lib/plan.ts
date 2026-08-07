import type { JobFitReport } from "./job-fit.ts";
import type { CourseRecommendation } from "./courses.ts";

export interface PlanAction {
  id: string;
  titleEn: string;
  titleZh: string;
  detailEn: string;
  detailZh: string;
  type: "assessment" | "course" | "goal" | "review" | "practice" | "proof";
  href?: string;
}

export interface PlanPhase {
  id: string;
  titleEn: string;
  titleZh: string;
  daysEn: string;
  daysZh: string;
  focusEn: string;
  focusZh: string;
  actions: PlanAction[];
}

export interface PersonalPlan {
  phases: PlanPhase[];
}

export interface PlanInput {
  report: JobFitReport;
  courses: CourseRecommendation[];
  nextLesson: { courseId: string; titleEn: string; titleZh: string } | null;
  hasActiveGoal: boolean;
  reviewDue: boolean;
  gap: { labelEn: string; labelZh: string } | null;
}

export function buildPersonalPlan(input: PlanInput): PersonalPlan {
  const { report, courses, nextLesson, hasActiveGoal, reviewDue, gap } = input;
  const topRole = report.topRole?.role;
  const firstCourse = courses[0];
  const courseHref = nextLesson?.courseId ? `/growth/courses/${nextLesson.courseId}` : firstCourse ? `/growth/courses/${firstCourse.id}` : "/growth/courses";
  const courseTitleEn = nextLesson?.titleEn || firstCourse?.titleEn || "Recommended Course";
  const courseTitleZh = nextLesson?.titleZh || firstCourse?.titleZh || "推荐课程";

  const phases: PlanPhase[] = [
    {
      id: "foundation",
      titleEn: "Foundation",
      titleZh: "建立基础",
      daysEn: "Days 1-30",
      daysZh: "第 1-30 天",
      focusEn: "Complete your core profile and start one recommended course.",
      focusZh: "完成核心测评档案，并开始一门推荐课程。",
      actions: [
        {
          id: "profile",
          titleEn: "Complete your core assessment profile",
          titleZh: "完成核心测评档案",
          detailEn: report.completion < 6 ? `Complete the next core assessment to unlock your integrated report.` : `Core profile complete. Keep your reports fresh with retakes.`,
          detailZh: report.completion < 6 ? `完成下一项核心测评，解锁综合报告。` : `核心档案已完成，通过重测保持新鲜。`,
          type: "assessment",
          href: report.completion < 6 ? "/assessments" : "/report/integrated",
        },
        {
          id: "course-start",
          titleEn: `Start "${courseTitleEn}"`,
          titleZh: `开始《${courseTitleZh}》`,
          detailEn: `Open the course and complete the first lesson.`,
          detailZh: `打开课程并完成第一课。`,
          type: "course",
          href: courseHref,
        },
        {
          id: "goal",
          titleEn: hasActiveGoal ? "Review your active goal" : "Set one weekly goal",
          titleZh: hasActiveGoal ? "回顾进行中的目标" : "设定一个本周目标",
          detailEn: hasActiveGoal ? `Keep one active goal focused and small.` : `Write one small goal you can finish in 7 days.`,
          detailZh: hasActiveGoal ? `保持一个聚焦的小目标。` : `写下一个 7 天内能完成的小目标。`,
          type: "goal",
          href: "/growth",
        },
        ...(reviewDue
          ? [{
              id: "review",
              titleEn: "Complete your weekly review",
              titleZh: "完成本周复盘",
              detailEn: "Reflect on what worked and set next week's focus.",
              detailZh: "回顾有效做法，并设定下周重点。",
              type: "review" as const,
              href: "/growth",
            }]
          : []),
      ],
    },
    {
      id: "practice",
      titleEn: "Deliberate Practice",
      titleZh: "刻意练习",
      daysEn: "Days 31-60",
      daysZh: "第 31-60 天",
      focusEn: "Turn the framework into real work and close your biggest gap.",
      focusZh: "把框架变成真实工作，并补上最大短板。",
      actions: [
        {
          id: "course-unit",
          titleEn: "Finish the next course unit",
          titleZh: "完成下一单元课程",
          detailEn: `Work through Skill Building and Applied Mastery in "${courseTitleEn}".`,
          detailZh: `完成《${courseTitleZh}》的技能进阶与实战运用单元。`,
          type: "course",
          href: courseHref,
        },
        {
          id: "gap",
          titleEn: gap ? `Practice "${gap.labelEn}" for 20 minutes` : "Practice one growth area for 20 minutes",
          titleZh: gap ? `针对「${gap.labelZh}」练习 20 分钟` : "选一个成长领域练习 20 分钟",
          detailEn: "Deliberate practice with feedback beats passive reading.",
          detailZh: "带反馈的刻意练习胜过被动阅读。",
          type: "practice",
          href: "/report/talent",
        },
        {
          id: "goal-update",
          titleEn: "Update goals from course insights",
          titleZh: "根据课程洞察更新目标",
          detailEn: "Turn one course lesson into a concrete goal.",
          detailZh: "把一课内容变成具体目标。",
          type: "goal",
          href: "/growth",
        },
        ...(reviewDue
          ? [{
              id: "review-2",
              titleEn: "Complete your weekly review",
              titleZh: "完成本周复盘",
              detailEn: "Compare this week's plan with what actually happened.",
              detailZh: "对比本周计划与实际发生的事。",
              type: "review" as const,
              href: "/growth",
            }]
          : []),
      ],
    },
    {
      id: "proof",
      titleEn: "Proof & Portfolio",
      titleZh: "成果与作品集",
      daysEn: "Days 61-90",
      daysZh: "第 61-90 天",
      focusEn: "Finish the course, collect evidence, and plan the next level.",
      focusZh: "完成课程、收集证据，并规划下一级。",
      actions: [
        {
          id: "certificate",
          titleEn: `Earn the "${courseTitleEn}" certificate`,
          titleZh: `获得《${courseTitleZh}》证书`,
          detailEn: "Complete all lessons to unlock the certificate.",
          detailZh: "完成全部课时以解锁证书。",
          type: "proof",
          href: "/growth/certificates",
        },
        {
          id: "case",
          titleEn: "Write one portfolio case",
          titleZh: "写一个作品集案例",
          detailEn: "Situation, action, result, and learning from your sprint.",
          detailZh: "记录冲刺中的情境、行动、结果与学习。",
          type: "proof",
          href: "/growth/courses",
        },
        {
          id: "retake",
          titleEn: "Retake one assessment to compare progress",
          titleZh: "重测一项测评对比进步",
          detailEn: "Use history and trend reports to see what changed.",
          detailZh: "用历史与趋势报告查看变化。",
          type: "assessment",
          href: "/assessments",
        },
        {
          id: "next",
          titleEn: topRole ? `Plan the next step toward ${topRole.nameEn}` : "Plan the next course",
          titleZh: topRole ? `规划通往「${topRole.nameZh}」的下一步` : "规划下一门课程",
          detailEn: "Choose a next course or role path based on your profile.",
          detailZh: "根据档案选择下一门课程或岗位路径。",
          type: "course",
          href: "/report/talent",
        },
      ],
    },
  ];

  return { phases };
}

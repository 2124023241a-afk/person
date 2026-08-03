import type { JobFitReport } from "./job-fit";

export interface CourseRecommendation {
  id: string;
  titleEn: string;
  titleZh: string;
  providerEn: string;
  providerZh: string;
  category: "soft-skill" | "technical" | "career" | "wellbeing";
  levelEn: string;
  levelZh: string;
  durationEn: string;
  durationZh: string;
  whyEn: string;
  whyZh: string;
  traitKeys: string[];
  roleKeys: string[];
}

const course = (c: CourseRecommendation) => c;

export const COURSE_LIBRARY: CourseRecommendation[] = [
  course({
    id: "product-management",
    titleEn: "Product Management Foundations",
    titleZh: "产品管理基础",
    providerEn: "Reforge",
    providerZh: "学堂在线 / 产品经理训练营",
    category: "career",
    levelEn: "Beginner-Intermediate",
    levelZh: "初级到中级",
    durationEn: "4-6 weeks",
    durationZh: "4-6 周",
    whyEn: "Builds the communication, prioritization, and execution habits behind your product-manager match.",
    whyZh: "强化你产品经理匹配背后所需的沟通、优先级排序与执行习惯。",
    traitKeys: ["communication", "planning", "logicalMathematical"],
    roleKeys: ["product-manager", "entrepreneur"],
  }),
  course({
    id: "data-analysis",
    titleEn: "Data Analytics with SQL and Visualization",
    titleZh: "SQL 与数据可视化分析",
    providerEn: "Google Career Certificates",
    providerZh: "Google 职业证书 / 国内数据课程平台",
    category: "technical",
    levelEn: "Beginner",
    levelZh: "入门",
    durationEn: "8 weeks",
    durationZh: "8 周",
    whyEn: "Turns your numerical reasoning strength into practical tools for decision-making roles.",
    whyZh: "把你的数字推理优势转化为数据分析岗位需要的实用工具。",
    traitKeys: ["numericalScore", "logicalMathematical", "focus"],
    roleKeys: ["data-analyst", "researcher-scientist"],
  }),
  course({
    id: "software-engineering",
    titleEn: "Introduction to Computer Science",
    titleZh: "计算机科学导论",
    providerEn: "CS50 / Harvard",
    providerZh: "CS50 / 数据结构与算法课程",
    category: "technical",
    levelEn: "Beginner",
    levelZh: "入门",
    durationEn: "10-12 weeks",
    durationZh: "10-12 周",
    whyEn: "Develops the structured problem-solving and focus that technical and analytical roles rely on.",
    whyZh: "培养技术与分析岗位所依赖的结构化问题解决和专注能力。",
    traitKeys: ["logicalMathematical", "numericalScore", "focus"],
    roleKeys: ["software-engineer", "data-analyst", "researcher-scientist"],
  }),
  course({
    id: "negotiation",
    titleEn: "Negotiation and Influence",
    titleZh: "谈判与影响力",
    providerEn: "Yale Online",
    providerZh: "谈判与销售训练课",
    category: "soft-skill",
    levelEn: "Intermediate",
    levelZh: "中级",
    durationEn: "4 weeks",
    durationZh: "4 周",
    whyEn: "Strengthens the communication and relationship skills that client-facing and leadership roles need.",
    whyZh: "强化面向客户与领导岗位所需的沟通和关系经营能力。",
    traitKeys: ["communication", "extraversion", "empathy"],
    roleKeys: ["sales-account-manager", "entrepreneur", "people-manager"],
  }),
  course({
    id: "teaching-communication",
    titleEn: "Teaching and Presentation Skills",
    titleZh: "教学与表达呈现",
    providerEn: "Coursera",
    providerZh: "演讲与课程设计课程",
    category: "soft-skill",
    levelEn: "Beginner-Intermediate",
    levelZh: "初级到中级",
    durationEn: "5 weeks",
    durationZh: "5 周",
    whyEn: "Sharpens the explanation and empathy skills behind teaching, training, and knowledge work.",
    whyZh: "提升教学、培训与知识型工作背后的讲解和共情能力。",
    traitKeys: ["expression", "linguistic", "communication"],
    roleKeys: ["teacher-trainer", "creative-writer", "consultant-coach"],
  }),
  course({
    id: "people-management",
    titleEn: "First-Time Manager",
    titleZh: "新任管理者训练营",
    providerEn: "Manager Tools",
    providerZh: "管理实践课程平台",
    category: "career",
    levelEn: "Intermediate",
    levelZh: "中级",
    durationEn: "6 weeks",
    durationZh: "6 周",
    whyEn: "Turns your collaboration and conflict-handling strengths into repeatable management routines.",
    whyZh: "把你的合作与冲突处理优势转化为可复用的管理动作。",
    traitKeys: ["conflictResolution", "collaboration", "planning"],
    roleKeys: ["people-manager", "product-manager"],
  }),
  course({
    id: "ux-design",
    titleEn: "UX Design Fundamentals",
    titleZh: "交互设计入门",
    providerEn: "Google UX Certificate",
    providerZh: "Google UX 证书 / 设计课程",
    category: "technical",
    levelEn: "Beginner",
    levelZh: "入门",
    durationEn: "6 weeks",
    durationZh: "6 周",
    whyEn: "Converts spatial thinking and openness into a practical design process.",
    whyZh: "把空间思维和开放性转化为可落地的设计流程。",
    traitKeys: ["spatial", "openness", "expression"],
    roleKeys: ["ux-designer", "creative-writer"],
  }),
  course({
    id: "operations",
    titleEn: "Operations and Process Optimization",
    titleZh: "运营与流程优化",
    providerEn: "Wharton Online",
    providerZh: "运营管理课程",
    category: "career",
    levelEn: "Intermediate",
    levelZh: "中级",
    durationEn: "4 weeks",
    durationZh: "4 周",
    whyEn: "Builds on your planning and conscientiousness to make processes more reliable.",
    whyZh: "基于你的计划组织与尽责性，让流程变得更稳定高效。",
    traitKeys: ["planning", "conscientiousness", "focus"],
    roleKeys: ["operations-coordinator", "people-manager"],
  }),
  course({
    id: "coaching",
    titleEn: "Coaching Skills for Professionals",
    titleZh: "教练式沟通",
    providerEn: "ICF-aligned programs",
    providerZh: "ICF 教练课程 / 咨询训练",
    category: "soft-skill",
    levelEn: "Intermediate",
    levelZh: "中级",
    durationEn: "5 weeks",
    durationZh: "5 周",
    whyEn: "Deepens the empathy and self-awareness needed for advisory and people development roles.",
    whyZh: "深化咨询与人才发展岗位所需的同理心和自我觉察。",
    traitKeys: ["empathy", "selfAwareness", "comprehension"],
    roleKeys: ["consultant-coach", "people-manager"],
  }),
  course({
    id: "research-methods",
    titleEn: "Research Methods and Critical Thinking",
    titleZh: "科研方法与批判性思维",
    providerEn: "MIT OpenCourseWare",
    providerZh: "研究方法与论文写作课程",
    category: "technical",
    levelEn: "Intermediate",
    levelZh: "中级",
    durationEn: "8 weeks",
    durationZh: "8 周",
    whyEn: "Strengthens rigorous question-setting and analysis for research-oriented paths.",
    whyZh: "为研究型方向强化严谨设问与深度分析能力。",
    traitKeys: ["logicalMathematical", "focus", "intrapersonal"],
    roleKeys: ["researcher-scientist", "data-analyst"],
  }),
  course({
    id: "creative-writing",
    titleEn: "Creative Writing Workshop",
    titleZh: "写作与内容创作",
    providerEn: "MasterClass",
    providerZh: "写作训练 / 内容创作课程",
    category: "career",
    levelEn: "Beginner-Intermediate",
    levelZh: "初级到中级",
    durationEn: "6 weeks",
    durationZh: "6 周",
    whyEn: "Turns linguistic and expression strengths into a consistent publishing practice.",
    whyZh: "把语言与表达优势转化为持续输出的创作习惯。",
    traitKeys: ["linguistic", "expression", "openness"],
    roleKeys: ["creative-writer", "teacher-trainer"],
  }),
  course({
    id: "lean-startup",
    titleEn: "Lean Startup and Experimentation",
    titleZh: "精益创业与快速验证",
    providerEn: "Stanford Online",
    providerZh: "精益创业课程",
    category: "career",
    levelEn: "Intermediate",
    levelZh: "中级",
    durationEn: "5 weeks",
    durationZh: "5 周",
    whyEn: "Matches your self-direction and achievement drive with a disciplined way to test ideas.",
    whyZh: "用严谨的验证方法承接你的自主导向和成就动机。",
    traitKeys: ["selfDirection", "achievement", "adaptability"],
    roleKeys: ["entrepreneur", "product-manager"],
  }),
  course({
    id: "emotional-intelligence",
    titleEn: "Emotional Intelligence at Work",
    titleZh: "职场情商与压力管理",
    providerEn: "Coursera",
    providerZh: "职场情商课程",
    category: "wellbeing",
    levelEn: "Beginner",
    levelZh: "入门",
    durationEn: "4 weeks",
    durationZh: "4 周",
    whyEn: "Builds emotion regulation and self-awareness that support collaboration and leadership.",
    whyZh: "提升情绪调节与自我觉察，为协作和领导角色打基础。",
    traitKeys: ["emotionRegulation", "selfAwareness", "collaboration"],
    roleKeys: ["people-manager", "consultant-coach", "sales-account-manager"],
  }),
  course({
    id: "learning-to-learn",
    titleEn: "Learning How to Learn",
    titleZh: "高效学习与专注",
    providerEn: "Coursera",
    providerZh: "高效学习课程",
    category: "wellbeing",
    levelEn: "Beginner",
    levelZh: "入门",
    durationEn: "4 weeks",
    durationZh: "4 周",
    whyEn: "Improves focus and memory habits that compound across every career direction.",
    whyZh: "提升专注与记忆习惯，为任何职业方向积累复利。",
    traitKeys: ["focus", "memorySpan", "planning"],
    roleKeys: ["data-analyst", "software-engineer", "researcher-scientist"],
  }),
];

export function recommendCourses(report: JobFitReport, limit = 4): CourseRecommendation[] {
  if (!report.topRole) return [];
  const topRoleKeys = report.roles.slice(0, 3).map((r) => r.role.key);
  const topGapKeys = new Set<string>();
  const topStrengthKeys = new Set<string>();
  for (const r of report.roles.slice(0, 3)) {
    for (const g of r.gaps) topGapKeys.add(g.key);
    for (const s of r.strengths) topStrengthKeys.add(s.key);
  }

  const scored = COURSE_LIBRARY.map((c) => {
    let score = 0;
    topRoleKeys.forEach((key, i) => {
      if (c.roleKeys.includes(key)) score += Math.max(0, 3 - i);
    });
    for (const t of c.traitKeys) {
      if (topGapKeys.has(t)) score += 2;
      else if (topStrengthKeys.has(t)) score += 1;
    }
    return { course: c, score };
  })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((c) => c.course);

  return scored.length > 0 ? scored : COURSE_LIBRARY.slice(0, Math.min(limit, 3));
}

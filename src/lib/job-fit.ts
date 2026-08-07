import type { IntegratedInput } from "./integrated";
import { JOB_ROLE_JA, TRAIT_LABELS_JA } from "./job-fit-ja.ts";

export interface RoleTrait {
  key: string;
  weight: number;
}

export interface CareerRole {
  key: string;
  nameEn: string;
  nameZh: string;
  taglineEn: string;
  taglineZh: string;
  summaryEn: string;
  summaryZh: string;
  traits: RoleTrait[];
  directionsEn: string[];
  directionsZh: string[];
}

export interface TraitInsight {
  key: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  score: number;
}

export interface RoleFit {
  role: CareerRole;
  fitScore: number;
  coverage: number;
  strengths: TraitInsight[];
  gaps: TraitInsight[];
}

export interface JobFitReport {
  completion: number;
  readiness: "complete" | "partial" | "empty";
  topRole: RoleFit | null;
  roles: RoleFit[];
  profileStrengths: TraitInsight[];
  profileGaps: TraitInsight[];
  enterpriseSummaryEn: string;
  enterpriseSummaryZh: string;
  enterpriseSummaryJa: string;
  directionsEn: string[];
  directionsZh: string[];
  directionsJa: string[];
}

export const TRAIT_LABELS: Record<string, { en: string; zh: string }> = {
  openness: { en: "Openness", zh: "经验开放性" },
  conscientiousness: { en: "Conscientiousness", zh: "尽责性" },
  extraversion: { en: "Extraversion", zh: "外向性" },
  agreeableness: { en: "Agreeableness", zh: "宜人性" },
  stability: { en: "Emotional Stability", zh: "情绪稳定性" },
  linguistic: { en: "Linguistic", zh: "语言智能" },
  logicalMathematical: { en: "Logical-Math", zh: "逻辑数学智能" },
  spatial: { en: "Spatial", zh: "空间智能" },
  musical: { en: "Musical", zh: "音乐智能" },
  bodilyKinesthetic: { en: "Physical", zh: "身体运动智能" },
  interpersonal: { en: "Interpersonal", zh: "人际智能" },
  intrapersonal: { en: "Intrapersonal", zh: "内省智能" },
  naturalistic: { en: "Naturalistic", zh: "自然观察智能" },
  overallScore: { en: "Cognitive Overall", zh: "认知总分" },
  logicScore: { en: "Reasoning", zh: "逻辑推理" },
  memorySpan: { en: "Working Memory", zh: "记忆广度" },
  memoryBackwardSpan: { en: "Backward Memory", zh: "倒序记忆" },
  speedScore: { en: "Processing Speed", zh: "加工速度" },
  verbalScore: { en: "Verbal Reasoning", zh: "语言理解" },
  numericalScore: { en: "Numerical Reasoning", zh: "数字推理" },
  selfDirection: { en: "Self-Direction", zh: "自主导向" },
  stimulation: { en: "Stimulation", zh: "刺激寻求" },
  hedonism: { en: "Hedonism", zh: "享乐主义" },
  achievement: { en: "Achievement", zh: "成就导向" },
  power: { en: "Power", zh: "权力导向" },
  security: { en: "Security", zh: "安全需求" },
  conformity: { en: "Conformity", zh: "遵从规范" },
  tradition: { en: "Tradition", zh: "传统导向" },
  benevolence: { en: "Benevolence", zh: "利他关怀" },
  universalism: { en: "Universalism", zh: "普世价值" },
  selfAwareness: { en: "Self-Awareness", zh: "自我觉察" },
  emotionRegulation: { en: "Emotion Regulation", zh: "情绪调节" },
  empathy: { en: "Empathy", zh: "同理心" },
  communication: { en: "Communication", zh: "沟通表达" },
  conflictResolution: { en: "Conflict Resolution", zh: "冲突处理" },
  collaboration: { en: "Collaboration", zh: "合作协作" },
  strength: { en: "Physical Strength", zh: "体能力量" },
  endurance: { en: "Endurance", zh: "耐力持久" },
  flexibility: { en: "Flexibility", zh: "柔韧灵活" },
  coordination: { en: "Coordination", zh: "身体协调" },
  vocabulary: { en: "Vocabulary", zh: "词汇量" },
  expression: { en: "Expression", zh: "口头表达" },
  comprehension: { en: "Comprehension", zh: "理解能力" },
  planning: { en: "Planning", zh: "计划组织" },
  focus: { en: "Focus", zh: "专注力" },
  adaptability: { en: "Adaptability", zh: "适应力" },
};

const trait = (key: string, weight: number): RoleTrait => ({ key, weight });

export const CAREER_ROLES: CareerRole[] = [
  {
    key: "product-manager",
    nameEn: "Product Manager",
    nameZh: "产品经理",
    taglineEn: "Connect user needs with execution",
    taglineZh: "连接用户需求与落地执行",
    summaryEn: "Balances analytical thinking, communication, and disciplined execution to move ideas into shipped products.",
    summaryZh: "在分析、沟通与执行之间取得平衡，把想法持续推进成可交付的产品。",
    traits: [
      trait("conscientiousness", 0.2),
      trait("interpersonal", 0.2),
      trait("communication", 0.15),
      trait("logicalMathematical", 0.15),
      trait("adaptability", 0.15),
      trait("achievement", 0.15),
    ],
    directionsEn: ["Run one end-to-end product experiment", "Practice cross-team communication and prioritization"],
    directionsZh: ["完整跑通一次端到端产品实验", "练习跨团队沟通与需求优先级排序"],
  },
  {
    key: "data-analyst",
    nameEn: "Data Analyst",
    nameZh: "数据分析师",
    taglineEn: "Turn data into decisions",
    taglineZh: "把数据变成决策",
    summaryEn: "Strong numerical reasoning and focus, well suited to finding patterns and communicating evidence-backed answers.",
    summaryZh: "数字推理与专注力突出，适合从数据中寻找规律并给出有依据的答案。",
    traits: [
      trait("logicalMathematical", 0.25),
      trait("numericalScore", 0.25),
      trait("focus", 0.15),
      trait("conscientiousness", 0.15),
      trait("planning", 0.1),
      trait("selfDirection", 0.1),
    ],
    directionsEn: ["Build a portfolio with three real datasets", "Learn SQL and dashboard storytelling"],
    directionsZh: ["用三个真实数据集做出分析作品集", "学习 SQL 与看板叙事"],
  },
  {
    key: "software-engineer",
    nameEn: "Software Engineer",
    nameZh: "软件工程师",
    taglineEn: "Build reliable systems with logic and focus",
    taglineZh: "用逻辑与专注构建可靠系统",
    summaryEn: "Logical-mathematical ability combined with focus and planning supports disciplined technical work.",
    summaryZh: "逻辑数学能力与专注、规划能力结合，适合严谨的技术研发工作。",
    traits: [
      trait("logicalMathematical", 0.25),
      trait("numericalScore", 0.2),
      trait("focus", 0.15),
      trait("conscientiousness", 0.2),
      trait("intrapersonal", 0.1),
      trait("planning", 0.1),
    ],
    directionsEn: ["Ship a small open-source project", "Practice test-driven development"],
    directionsZh: ["完成一个小型开源项目", "练习测试驱动开发"],
  },
  {
    key: "sales-account-manager",
    nameEn: "Sales / Account Manager",
    nameZh: "销售 / 客户经理",
    taglineEn: "Drive results through relationships",
    taglineZh: "通过关系推动结果",
    summaryEn: "Extraversion, empathy, and communication create natural strength in client-facing, results-oriented roles.",
    summaryZh: "外向性、同理心与沟通表达突出，天然适合面向客户、结果驱动的角色。",
    traits: [
      trait("extraversion", 0.25),
      trait("communication", 0.2),
      trait("empathy", 0.15),
      trait("achievement", 0.15),
      trait("interpersonal", 0.15),
      trait("adaptability", 0.1),
    ],
    directionsEn: ["Run twenty discovery conversations", "Learn structured negotiation"],
    directionsZh: ["完成二十次需求访谈", "学习结构化谈判方法"],
  },
  {
    key: "teacher-trainer",
    nameEn: "Teacher / Trainer",
    nameZh: "教师 / 培训师",
    taglineEn: "Explain, coach, and grow others",
    taglineZh: "讲解、辅导并成就他人",
    summaryEn: "Expression, empathy, and linguistic ability support teaching, training, and knowledge transfer.",
    summaryZh: "表达力、同理心与语言智能突出，适合教学、培训和知识传递。",
    traits: [
      trait("expression", 0.25),
      trait("empathy", 0.2),
      trait("linguistic", 0.2),
      trait("communication", 0.15),
      trait("comprehension", 0.1),
      trait("benevolence", 0.1),
    ],
    directionsEn: ["Teach a short course to a real audience", "Collect learner feedback every week"],
    directionsZh: ["给真实听众讲授一门短课程", "每周收集学习者反馈"],
  },
  {
    key: "people-manager",
    nameEn: "People Manager",
    nameZh: "管理者 / 团队负责人",
    taglineEn: "Align people and priorities",
    taglineZh: "对齐人员与优先级",
    summaryEn: "Communication, conflict handling, and collaboration make you effective at coordinating people and delivery.",
    summaryZh: "沟通、冲突处理与合作能力突出，擅长协调人员与交付目标。",
    traits: [
      trait("communication", 0.2),
      trait("conflictResolution", 0.2),
      trait("collaboration", 0.15),
      trait("planning", 0.15),
      trait("empathy", 0.15),
      trait("achievement", 0.15),
    ],
    directionsEn: ["Lead a cross-functional project", "Build regular 1:1 and feedback loops"],
    directionsZh: ["负责一次跨职能项目", "建立定期 1:1 与反馈机制"],
  },
  {
    key: "ux-designer",
    nameEn: "UX Designer",
    nameZh: "UX 设计师",
    taglineEn: "Design for how people think",
    taglineZh: "为人的思维方式而设计",
    summaryEn: "Openness and spatial thinking combine into a strong visual and human-centered design profile.",
    summaryZh: "开放性与空间思维结合，形成较强的视觉与人本设计画像。",
    traits: [
      trait("openness", 0.3),
      trait("spatial", 0.25),
      trait("expression", 0.15),
      trait("adaptability", 0.15),
      trait("selfDirection", 0.15),
    ],
    directionsEn: ["Redesign one real product flow", "Build a visual portfolio"],
    directionsZh: ["重新设计一个真实产品流程", "搭建可视化作品集"],
  },
  {
    key: "operations-coordinator",
    nameEn: "Operations Coordinator",
    nameZh: "运营 / 协调专员",
    taglineEn: "Keep complex work moving",
    taglineZh: "让复杂工作持续运转",
    summaryEn: "Conscientiousness, planning, and focus suit roles that keep processes reliable and on schedule.",
    summaryZh: "尽责性、计划组织与专注力突出，适合保障流程稳定与按时交付的岗位。",
    traits: [
      trait("conscientiousness", 0.25),
      trait("planning", 0.2),
      trait("focus", 0.15),
      trait("communication", 0.15),
      trait("adaptability", 0.15),
      trait("security", 0.1),
    ],
    directionsEn: ["Optimize one recurring process end to end", "Practice exception handling and escalation"],
    directionsZh: ["端到端优化一个重复性流程", "练习异常处理与升级机制"],
  },
  {
    key: "consultant-coach",
    nameEn: "Consultant / Coach",
    nameZh: "咨询顾问 / 教练",
    taglineEn: "Help people see their next move",
    taglineZh: "帮助他人看清下一步",
    summaryEn: "Intrapersonal insight, empathy, and comprehension support advising, coaching, and facilitation.",
    summaryZh: "内省、同理心与理解能力突出，适合咨询、辅导和引导式工作。",
    traits: [
      trait("intrapersonal", 0.2),
      trait("empathy", 0.2),
      trait("selfAwareness", 0.15),
      trait("communication", 0.15),
      trait("comprehension", 0.15),
      trait("openness", 0.15),
    ],
    directionsEn: ["Coach one peer through a real decision", "Study structured problem-solving frameworks"],
    directionsZh: ["陪伴一位同伴完成一次真实决策", "学习结构化问题解决框架"],
  },
  {
    key: "researcher-scientist",
    nameEn: "Researcher / Scientist",
    nameZh: "研究 / 科研人员",
    taglineEn: "Ask precise questions, test rigorously",
    taglineZh: "提出精确问题并严谨检验",
    summaryEn: "Analytical reasoning, openness, and focus fit research work that rewards rigor and curiosity.",
    summaryZh: "分析推理、开放性与专注力突出，适合重视严谨与好奇心的研究工作。",
    traits: [
      trait("logicalMathematical", 0.25),
      trait("openness", 0.2),
      trait("numericalScore", 0.15),
      trait("intrapersonal", 0.15),
      trait("focus", 0.15),
      trait("selfDirection", 0.1),
    ],
    directionsEn: ["Replicate a small published study", "Write a research note every week"],
    directionsZh: ["复现一项小型已发表研究", "每周写一篇研究笔记"],
  },
  {
    key: "creative-writer",
    nameEn: "Creative Writer",
    nameZh: "内容创作者 / 作家",
    taglineEn: "Turn experience into narrative",
    taglineZh: "把经历转化为叙事",
    summaryEn: "Linguistic ability, openness, and expression support writing, content, and narrative work.",
    summaryZh: "语言智能、开放性与表达力突出，适合写作、内容与叙事类工作。",
    traits: [
      trait("linguistic", 0.3),
      trait("openness", 0.25),
      trait("expression", 0.2),
      trait("intrapersonal", 0.15),
      trait("selfDirection", 0.1),
    ],
    directionsEn: ["Publish twelve pieces in twelve weeks", "Build a reading and revision system"],
    directionsZh: ["十二周发布十二篇作品", "建立阅读与修改系统"],
  },
  {
    key: "entrepreneur",
    nameEn: "Entrepreneur",
    nameZh: "创业者",
    taglineEn: "Spot unmet needs and build",
    taglineZh: "发现未被满足的需求并创造",
    summaryEn: "Self-direction, achievement drive, and adaptability fit roles that create new value from scratch.",
    summaryZh: "自主导向、成就动机与适应力突出，适合从零创造新价值的工作。",
    traits: [
      trait("openness", 0.2),
      trait("selfDirection", 0.2),
      trait("achievement", 0.2),
      trait("adaptability", 0.15),
      trait("stimulation", 0.15),
      trait("extraversion", 0.1),
    ],
    directionsEn: ["Validate one idea with thirty interviews", "Launch a minimum version in thirty days"],
    directionsZh: ["用三十次访谈验证一个想法", "三十天内发布最小版本"],
  },
];

function pct5(v: number | undefined): number | null {
  if (typeof v !== "number" || Number.isNaN(v)) return null;
  return Math.max(0, Math.min(100, Math.round(v * 20)));
}

function pct100(v: number | undefined): number | null {
  if (typeof v !== "number" || Number.isNaN(v)) return null;
  return Math.max(0, Math.min(100, Math.round(v)));
}

function spanPct(v: number | undefined): number | null {
  if (typeof v !== "number" || Number.isNaN(v)) return null;
  return Math.max(0, Math.min(100, Math.round((v / 9) * 100)));
}

function put(map: Record<string, number>, key: string, value: number | null | undefined) {
  if (value !== null && value !== undefined) map[key] = value;
}

function buildTraits(input: IntegratedInput): Record<string, number> {
  const out: Record<string, number> = {};
  const bf = input.bigFive;
  if (bf) {
    put(out, "openness", pct5(bf.openness));
    put(out, "conscientiousness", pct5(bf.conscientiousness));
    put(out, "extraversion", pct5(bf.extraversion));
    put(out, "agreeableness", pct5(bf.agreeableness));
    put(out, "stability", pct5(6 - bf.neuroticism));
  }
  const mi = input.multipleIntelligence;
  if (mi) {
    put(out, "linguistic", pct5(mi.linguistic));
    put(out, "logicalMathematical", pct5(mi.logicalMathematical));
    put(out, "spatial", pct5(mi.spatial));
    put(out, "musical", pct5(mi.musical));
    put(out, "bodilyKinesthetic", pct5(mi.bodilyKinesthetic));
    put(out, "interpersonal", pct5(mi.interpersonal));
    put(out, "intrapersonal", pct5(mi.intrapersonal));
    put(out, "naturalistic", pct5(mi.naturalistic));
  }
  const cog = input.cognitive;
  if (cog) {
    put(out, "overallScore", pct100(cog.overallScore));
    put(out, "logicScore", pct100(cog.logicScore));
    put(out, "memorySpan", spanPct(cog.memorySpan));
    put(out, "memoryBackwardSpan", spanPct(cog.memoryBackwardSpan));
    put(out, "speedScore", pct100(cog.speedScore));
    put(out, "verbalScore", pct100(cog.verbalScore));
    put(out, "numericalScore", pct100(cog.numericalScore));
  }
  const values = input.values;
  if (values) {
    put(out, "selfDirection", pct5(values.selfDirection));
    put(out, "stimulation", pct5(values.stimulation));
    put(out, "hedonism", pct5(values.hedonism));
    put(out, "achievement", pct5(values.achievement));
    put(out, "power", pct5(values.power));
    put(out, "security", pct5(values.security));
    put(out, "conformity", pct5(values.conformity));
    put(out, "tradition", pct5(values.tradition));
    put(out, "benevolence", pct5(values.benevolence));
    put(out, "universalism", pct5(values.universalism));
  }
  const eq = input.eq;
  if (eq) {
    put(out, "selfAwareness", pct5(eq.selfAwareness));
    put(out, "emotionRegulation", pct5(eq.emotionRegulation));
    put(out, "empathy", pct5(eq.empathy));
    put(out, "communication", pct5(eq.communication));
    put(out, "conflictResolution", pct5(eq.conflictResolution));
    put(out, "collaboration", pct5(eq.collaboration));
  }
  const capability = input.capability;
  if (capability) {
    put(out, "strength", pct5(capability.strength));
    put(out, "endurance", pct5(capability.endurance));
    put(out, "flexibility", pct5(capability.flexibility));
    put(out, "coordination", pct5(capability.coordination));
    put(out, "vocabulary", pct5(capability.vocabulary));
    put(out, "expression", pct5(capability.expression));
    put(out, "comprehension", pct5(capability.comprehension));
    put(out, "planning", pct5(capability.planning));
    put(out, "focus", pct5(capability.focus));
    put(out, "collaboration", pct5(capability.collaboration));
    put(out, "adaptability", pct5(capability.adaptability));
  }
  return out;
}

function label(key: string): { labelEn: string; labelZh: string; labelJa: string } {
  const l = TRAIT_LABELS[key];
  return { labelEn: l?.en || key, labelZh: l?.zh || key, labelJa: TRAIT_LABELS_JA[key] || key };
}

function computeRoleFit(role: CareerRole, traits: Record<string, number>): RoleFit | null {
  let weighted = 0;
  let availableWeight = 0;
  let totalWeight = 0;
  const contributions: Array<{ key: string; weight: number; score: number; contribution: number }> = [];
  for (const t of role.traits) {
    totalWeight += t.weight;
    const score = traits[t.key];
    if (score === undefined) continue;
    availableWeight += t.weight;
    const contribution = t.weight * score;
    weighted += contribution;
    contributions.push({ key: t.key, weight: t.weight, score, contribution });
  }
  if (availableWeight === 0) return null;
  const fitScore = Math.round(weighted / availableWeight);
  const coverage = Math.round((availableWeight / totalWeight) * 100) / 100;
  const byContribution = [...contributions].sort((a, b) => b.contribution - a.contribution);
  const strengths = byContribution.slice(0, 3).map((t) => ({ key: t.key, ...label(t.key), score: t.score }));
  const gaps = contributions
    .filter((t) => t.score < 55 && t.weight >= 0.1)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map((t) => ({ key: t.key, ...label(t.key), score: t.score }));
  return { role, fitScore, coverage, strengths, gaps };
}

function aggregateInsights(roles: RoleFit[], pick: (r: RoleFit) => TraitInsight[]): TraitInsight[] {
  const byKey = new Map<string, TraitInsight & { count: number }>();
  for (const r of roles.slice(0, 5)) {
    for (const s of pick(r)) {
      const cur = byKey.get(s.key);
      if (!cur) {
        byKey.set(s.key, { ...s, count: 1 });
      } else {
        cur.count += 1;
        cur.score = Math.max(cur.score, s.score);
      }
    }
  }
  return [...byKey.values()]
    .sort((a, b) => b.count - a.count || b.score - a.score)
    .slice(0, 4)
    .map((item) => ({
      key: item.key,
      labelEn: item.labelEn,
      labelZh: item.labelZh,
      labelJa: item.labelJa,
      score: item.score,
    }));
}

export function computeJobFit(input: IntegratedInput): JobFitReport {
  const missing: string[] = [];
  if (!input.bigFive) missing.push("bigFive");
  if (!input.multipleIntelligence) missing.push("multipleIntelligence");
  if (!input.cognitive) missing.push("cognitive");
  if (!input.values) missing.push("values");
  if (!input.eq) missing.push("eq");
  if (!input.capability) missing.push("capability");
  const completion = 6 - missing.length;
  const readiness: JobFitReport["readiness"] = completion === 6 ? "complete" : completion === 0 ? "empty" : "partial";

  if (completion === 0) {
    return {
      completion,
      readiness,
      topRole: null,
      roles: [],
      profileStrengths: [],
      profileGaps: [],
      enterpriseSummaryEn: "",
      enterpriseSummaryZh: "",
      enterpriseSummaryJa: "",
      directionsEn: [],
      directionsZh: [],
      directionsJa: [],
    };
  }

  const traits = buildTraits(input);
  const roles = CAREER_ROLES.map((role) => computeRoleFit(role, traits))
    .filter((r): r is RoleFit => r !== null)
    .sort((a, b) => b.fitScore - a.fitScore || b.coverage - a.coverage);
  const topRole = roles[0] ?? null;
  const profileStrengths = aggregateInsights(roles, (r) => r.strengths);
  const profileGaps = aggregateInsights(roles, (r) => r.gaps);

  const signature = topRole ? topRole.strengths.slice(0, 3).map((s) => s.labelEn).join(", ") : "";
  const signatureZh = topRole ? topRole.strengths.slice(0, 3).map((s) => s.labelZh).join("、") : "";
  const second = roles[1];
  const enterpriseSummaryEn = topRole
    ? `Top matches: ${topRole.role.nameEn} (${topRole.fitScore})${second ? `, ${second.role.nameEn} (${second.fitScore})` : ""}. Signature strengths: ${signature}.`
    : "";
  const enterpriseSummaryZh = topRole
    ? `最佳匹配：${topRole.role.nameZh}（${topRole.fitScore}）${second ? `、${second.role.nameZh}（${second.fitScore}）` : ""}。核心优势：${signatureZh}。`
    : "";
  const enterpriseSummaryJa = topRole
    ? `最適マッチ：${JOB_ROLE_JA[topRole.role.key]?.nameJa || topRole.role.nameEn}（${topRole.fitScore}）${second ? `、${JOB_ROLE_JA[second.role.key]?.nameJa || second.role.nameEn}（${second.fitScore}）` : ""}。中核の強み：${topRole.strengths.slice(0, 3).map((s) => s.labelJa).join("、")}。`
    : "";

  const topThree = roles.slice(0, 3);
  const directionsEn = topThree.map((r) => `${r.role.nameEn} (${r.fitScore}%): ${r.role.summaryEn} Start with ${r.role.directionsEn[0]}.`);
  const directionsZh = topThree.map((r) => `${r.role.nameZh}（${r.fitScore}%）：${r.role.summaryZh} 第一步：${r.role.directionsZh[0]}。`);
  const directionsJa = topThree.map((r) => `${JOB_ROLE_JA[r.role.key]?.nameJa || r.role.nameEn}（${r.fitScore}%）：${JOB_ROLE_JA[r.role.key]?.summaryJa || r.role.summaryEn} 最初の一歩：${JOB_ROLE_JA[r.role.key]?.directionsJa?.[0] || r.role.directionsEn[0]}。`);

  return {
    completion,
    readiness,
    topRole,
    roles,
    profileStrengths,
    profileGaps,
    enterpriseSummaryEn,
    enterpriseSummaryZh,
    enterpriseSummaryJa,
    directionsEn,
    directionsZh,
    directionsJa,
  };
}

export interface RolePathStage {
  monthEn: string;
  monthZh: string;
  titleEn: string;
  titleZh: string;
  focusEn: string;
  focusZh: string;
  actionsEn: string[];
  actionsZh: string[];
}

export interface RolePath {
  roleKey: string;
  stages: RolePathStage[];
}

function stage(
  monthZh: string,
  monthEn: string,
  titleZh: string,
  titleEn: string,
  focusZh: string,
  focusEn: string,
  actionsZh: string[],
  actionsEn: string[]
): RolePathStage {
  return { monthZh, monthEn, titleZh, titleEn, focusZh, focusEn, actionsZh, actionsEn };
}

export const ROLE_PATHS: Record<string, RolePath> = {
  "product-manager": {
    roleKey: "product-manager",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "把用户需求变成可执行的产品方案。", "Turn user needs into executable product plans.",
        ["完成产品管理基础课", "拆解一个你常用的产品，写出需求优先级"],
        ["Finish a product management foundations course", "Break down a product you use and write its priority backlog"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在真实项目里练习跨团队推进。", "Practice cross-team delivery on a real project.",
        ["参与或发起一个小型产品实验", "每周与开发、设计同步一次需求"],
        ["Join or start a small product experiment", "Hold weekly requirements syncs with dev and design"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "沉淀一套属于自己的产品方法。", "Build your own product methodology.",
        ["整理一个完整案例：从洞察到上线", "复盘数据并写一篇项目复盘"],
        ["Document one full case from insight to launch", "Review the numbers and write a project retrospective"]
      ),
    ],
  },
  "data-analyst": {
    roleKey: "data-analyst",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "把数据问题拆成可执行的查询。", "Break data questions into executable queries.",
        ["完成 SQL 与数据可视化课程", "用 3 个公开数据集做基础分析"],
        ["Finish an SQL and visualization course", "Run basic analysis on three public datasets"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在真实业务数据中练习。", "Practice with real business data.",
        ["为一次真实决策制作数据看板", "练习用指标回答业务问题"],
        ["Build a dashboard for a real decision", "Practice answering business questions with metrics"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "形成可展示的分析作品集。", "Build a portfolio of analysis cases.",
        ["发布 2-3 个完整分析案例", "学习统计与实验设计基础"],
        ["Publish two or three full analysis cases", "Learn statistics and experiment design basics"]
      ),
    ],
  },
  "software-engineer": {
    roleKey: "software-engineer",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "建立编程与调试的基本功。", "Build core programming and debugging skills.",
        ["完成计算机科学导论", "用一门语言完成 20 个小练习"],
        ["Finish an introduction to computer science", "Complete twenty small exercises in one language"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "参与真实项目并学会拆解。", "Join real projects and learn to decompose work.",
        ["给开源项目提交一次修复", "练习测试驱动开发"],
        ["Submit one fix to an open-source project", "Practice test-driven development"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "拥有可验证的技术成果。", "Have verifiable technical outcomes.",
        ["完成一个端到端小项目", "整理技术博客或作品集"],
        ["Finish one end-to-end project", "Publish a technical blog post or portfolio"]
      ),
    ],
  },
  "sales-account-manager": {
    roleKey: "sales-account-manager",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "建立客户视角与沟通习惯。", "Build a customer mindset and communication habits.",
        ["完成谈判与影响力课程", "记录 5 次真实对话并复盘"],
        ["Finish a negotiation and influence course", "Record and review five real conversations"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在真实场景里推动成交。", "Drive outcomes in real conversations.",
        ["完成 20 次需求访谈", "练习结构化提案"],
        ["Run twenty discovery conversations", "Practice structured proposals"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "用结果证明销售能力。", "Prove sales ability with results.",
        ["整理客户案例与成果数据", "建立自己的客户跟进方法"],
        ["Document customer cases and outcomes", "Build your own follow-up system"]
      ),
    ],
  },
  "teacher-trainer": {
    roleKey: "teacher-trainer",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "把知识讲清楚。", "Learn to explain clearly.",
        ["完成教学与表达课程", "把学过的内容讲给一个人听"],
        ["Finish a teaching and presentation course", "Explain something you learned to one person"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在真实教学中获得反馈。", "Get feedback from real teaching.",
        ["讲授一门短课程", "每周收集学习者反馈"],
        ["Teach a short course", "Collect learner feedback every week"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "形成自己的教学作品。", "Create your own teaching assets.",
        ["沉淀一门完整课程的大纲与讲义", "整理学员成长案例"],
        ["Build a complete course outline and notes", "Document learner growth cases"]
      ),
    ],
  },
  "people-manager": {
    roleKey: "people-manager",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "理解管理与协作的基本动作。", "Learn the basics of managing and collaborating.",
        ["完成新任管理者课程", "为团队成员建立 1:1 节奏"],
        ["Finish a first-time manager course", "Set up a regular 1:1 rhythm with your team"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在项目中练习协调与反馈。", "Practice coordination and feedback in projects.",
        ["负责一次跨职能小项目", "练习结构化反馈"],
        ["Own a small cross-functional project", "Practice structured feedback"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "用团队成果验证管理能力。", "Validate management skill through team results.",
        ["复盘一次项目协作案例", "建立自己的管理清单"],
        ["Review one collaboration case", "Build your own management checklist"]
      ),
    ],
  },
  "ux-designer": {
    roleKey: "ux-designer",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "建立用户视角与设计流程。", "Build a user-centered design process.",
        ["完成 UX 设计课程", "重新设计一个真实流程"],
        ["Finish a UX design course", "Redesign one real flow"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在真实项目里做设计迭代。", "Iterate on designs in real projects.",
        ["完成一次用户访谈", "根据反馈修改设计"],
        ["Run one user interview", "Revise the design from feedback"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "拥有可展示的设计作品集。", "Have a portfolio of design work.",
        ["整理 2-3 个完整案例", "学习基础动效与设计系统"],
        ["Present two or three full cases", "Learn motion basics and design systems"]
      ),
    ],
  },
  "operations-coordinator": {
    roleKey: "operations-coordinator",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "把流程梳理清楚。", "Map your process end to end.",
        ["完成运营与流程优化课程", "画出你负责流程的完整地图"],
        ["Finish an operations and process course", "Draw a complete map of the process you own"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "让流程更稳定可衡量。", "Make the process stable and measurable.",
        ["优化一个重复性流程", "为关键节点建立指标"],
        ["Optimize one recurring process", "Add metrics to key checkpoints"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "用数据证明流程改进。", "Prove improvements with data.",
        ["写一份流程优化复盘", "沉淀可复用的操作手册"],
        ["Write a process improvement review", "Create a reusable operations playbook"]
      ),
    ],
  },
  "consultant-coach": {
    roleKey: "consultant-coach",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "学习提问与倾听。", "Learn questioning and listening.",
        ["完成教练式沟通课程", "每周做一次深度倾听练习"],
        ["Finish a coaching communication course", "Do one deep-listening practice every week"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在真实对话中练习。", "Practice in real conversations.",
        ["陪伴一位同伴完成决策", "练习结构化问题解决"],
        ["Coach one peer through a decision", "Practice structured problem-solving"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "形成咨询案例与方法。", "Build cases and a repeatable approach.",
        ["整理 3 个辅导案例", "沉淀自己的提问框架"],
        ["Document three coaching cases", "Build your own questioning framework"]
      ),
    ],
  },
  "researcher-scientist": {
    roleKey: "researcher-scientist",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "建立研究方法基本功。", "Build research method fundamentals.",
        ["完成研究方法课程", "复现一项小型研究"],
        ["Finish a research methods course", "Replicate a small published study"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在真实问题中做严谨分析。", "Analyze real questions rigorously.",
        ["每周写一篇研究笔记", "练习设计一个假设检验"],
        ["Write a research note every week", "Practice designing a hypothesis test"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "形成可分享的研究成果。", "Produce shareable research output.",
        ["整理一篇研究简报", "把成果讲给非专业的人听"],
        ["Write a research brief", "Explain the findings to a non-specialist"]
      ),
    ],
  },
  "creative-writer": {
    roleKey: "creative-writer",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "建立稳定输出习惯。", "Build a consistent writing habit.",
        ["完成写作课程", "每周发布一篇短文"],
        ["Finish a creative writing course", "Publish one short piece every week"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "在反馈中打磨表达。", "Polish your voice with feedback.",
        ["建立阅读与修改系统", "参加一次写作互评"],
        ["Build a reading and revision system", "Join one peer-writing review"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "形成作品集与个人风格。", "Develop a portfolio and personal style.",
        ["整理 12 篇代表作", "尝试一个完整叙事作品"],
        ["Select twelve representative pieces", "Attempt one complete narrative work"]
      ),
    ],
  },
  entrepreneur: {
    roleKey: "entrepreneur",
    stages: [
      stage(
        "第 1 个月", "Month 1", "起步", "Foundation",
        "把想法变成可验证假设。", "Turn an idea into a testable hypothesis.",
        ["完成精益创业课程", "用 30 次访谈验证一个想法"],
        ["Finish a lean startup course", "Validate one idea with thirty interviews"]
      ),
      stage(
        "第 2-3 个月", "Months 2-3", "进阶", "Practice",
        "用最小版本快速验证。", "Validate quickly with a minimum version.",
        ["30 天内发布最小版本", "记录用户反馈并迭代"],
        ["Launch a minimum version in thirty days", "Track user feedback and iterate"]
      ),
      stage(
        "第 4-6 个月", "Months 4-6", "成果", "Proof",
        "形成可复制的增长路径。", "Build a repeatable growth path.",
        ["整理验证数据与结论", "复盘一次完整的从 0 到 1 过程"],
        ["Summarize validation data and conclusions", "Review one full zero-to-one process"]
      ),
    ],
  },
};

export function getRolePath(roleKey: string): RolePath | null {
  return ROLE_PATHS[roleKey] || null;
}

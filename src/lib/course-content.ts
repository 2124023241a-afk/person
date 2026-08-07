import { COURSE_LIBRARY } from "./courses.ts";

export interface CourseLesson {
  id: string;
  titleEn: string;
  titleZh: string;
  minutes: number;
  summaryEn: string;
  summaryZh: string;
  bodyEn: string[];
  bodyZh: string[];
  tasksEn: string[];
  tasksZh: string[];
  type?: "foundation" | "concept" | "example" | "practice" | "checkpoint" | "reflection";
  unitId?: string;
  objectivesEn?: string[];
  objectivesZh?: string[];
  exampleEn?: string;
  exampleZh?: string;
  expertTipEn?: string;
  expertTipZh?: string;
  quiz: {
    questionEn: string;
    questionZh: string;
    optionsEn: string[];
    optionsZh: string[];
    answer: number;
    explainEn: string;
    explainZh: string;
  };
}

export interface CourseUnit {
  id: string;
  titleEn: string;
  titleZh: string;
  titleJa?: string;
  subtitleEn: string;
  subtitleZh: string;
  subtitleJa?: string;
  lessons: CourseLesson[];
}

export interface CourseContent {
  courseId: string;
  introEn: string;
  introZh: string;
  lessons: CourseLesson[];
  units: CourseUnit[];
}

const CATEGORY_FOCUS: Record<string, { en: string; zh: string }> = {
  "soft-skill": {
    en: "communication, empathy, and self-awareness",
    zh: "沟通、共情与自我觉察",
  },
  technical: {
    en: "structured tools, practice, and repeatable workflows",
    zh: "结构化工具、练习与可复用的工作流",
  },
  career: {
    en: "role behaviors, real cases, and visible proof",
    zh: "岗位行为、真实案例与可见成果",
  },
  wellbeing: {
    en: "habits, recovery, and sustainable daily routines",
    zh: "习惯、恢复与可持续的日常节奏",
  },
};

function buildLessons(course: (typeof COURSE_LIBRARY)[number]): CourseLesson[] {
  const focus = CATEGORY_FOCUS[course.category] || CATEGORY_FOCUS["soft-skill"];
  return [
    {
      id: "start",
      titleEn: "Why This Course & Your Starting Point",
      titleZh: "为什么学这门课 & 你的起点",
      minutes: 10,
      summaryEn: `This course is recommended because ${course.whyEn}. Before learning, make the goal concrete so you can measure progress.`,
      summaryZh: `推荐这门课是因为：${course.whyZh}。开始学习前，先把目标具体化，方便后续衡量进步。`,
      bodyEn: [
        `MindQuest recommended ${course.titleEn} because it targets the abilities that matter for your current profile. The recommendation is not a general study list: it is a prioritized gap you can close with regular practice.`,
        `The best predictor of course success is a specific outcome. Instead of “learn the topic,” define one visible result: a completed project, a smoother conversation, a faster decision, or a habit you can repeat.`,
        `Set a baseline before you start. A 1-5 rating is enough. You will use the same scale at the end to see whether the course changed anything.`,
      ],
      bodyZh: [
        `MindQuest 推荐《${course.titleZh}》，是因为它对应你当前画像中值得优先补强的能力。这不是一份泛泛的学习清单，而是一个可以靠持续练习缩小的真实差距。`,
        `决定课程效果的最好方式是设定一个具体结果。不要只写“学会这门课”，而是定义可见的产出：完成一个项目、一次更顺畅的沟通、一个更快的决策，或一个能坚持的习惯。`,
        `开始前先建立基线。用 1-5 分评估即可，结束时用同一把尺子回看，就能判断课程是否真的带来了变化。`,
      ],
      tasksEn: [
        "Write one concrete outcome you want from this course.",
        "Rate your current skill from 1 to 5 and note why.",
        "Choose one real scenario at work or in study to apply it to.",
      ],
      tasksZh: [
        "写下你希望从这门课获得的一个具体结果。",
        "用 1-5 分评估当前能力，并写下理由。",
        "选一个工作或学习中的真实场景作为练习对象。",
      ],
      quiz: {
        questionEn: "What should you define before starting the course?",
        questionZh: "开始课程前，最应该先明确什么？",
        optionsEn: ["One concrete outcome", "More study time", "More notes", "An external certificate"],
        optionsZh: ["一个具体结果", "更长的学习时间", "更多笔记", "外部证书"],
        answer: 0,
        explainEn: "A specific outcome makes the course measurable and easier to turn into action.",
        explainZh: "具体结果让课程可衡量，也更容易转化为行动。",
      },
    },
    {
      id: "framework",
      titleEn: "Core Framework",
      titleZh: "核心框架",
      minutes: 20,
      summaryEn: `Focus on ${focus.en}. Learn the framework behind the course, then translate it into your own words.`,
      summaryZh: `本课聚焦${focus.zh}。先理解课程背后的方法框架，再把它转述成自己的语言。`,
      bodyEn: [
        `Every useful course hides a small framework: a sequence of steps, a set of questions, or a decision rule. Find that structure first. It is the part you can reuse in new situations.`,
        `For ${course.titleEn}, the emphasis is ${focus.en}. Keep the framework to a size you can explain in three sentences; if it is longer, you have not distilled it yet.`,
        `Knowledge becomes skill when you map the framework onto a real task. Pick the task from your goal, write the mapping down, and leave one open question you will answer in practice.`,
      ],
      bodyZh: [
        `每门有价值的课程背后都藏着一个小框架：一组步骤、一组问题，或一条决策规则。先找到它，因为它是你可以在新场景中重复使用的部分。`,
        `《${course.titleZh}》的重点是${focus.zh}。框架要小到能用三句话解释；如果更长，说明你还没有提炼到位。`,
        `知识只有在映射到真实任务时才变成能力。从你的目标里选一个任务，把映射写下来，并留下一个需要靠实践回答的问题。`,
      ],
      tasksEn: [
        "Summarize the core framework in three sentences.",
        "Map one framework step to a current task or goal.",
        "Write one question you still cannot answer yet.",
      ],
      tasksZh: [
        "用三句话总结核心方法。",
        "把框架中的一步对应到当前任务或目标。",
        "写下一个你暂时还回答不了的问题。",
      ],
      quiz: {
        questionEn: "What makes a framework usable?",
        questionZh: "什么样的框架才真正可用？",
        optionsEn: ["It can be explained in three sentences", "It has more steps", "It uses more terms", "It is memorized perfectly"],
        optionsZh: ["能用三句话解释清楚", "步骤更多", "术语更多", "背得滚瓜烂熟"],
        answer: 0,
        explainEn: "A framework you can explain simply is a framework you can actually apply.",
        explainZh: "能简单讲清楚的框架，才是你真正能应用的框架。",
      },
    },
    {
      id: "practice",
      titleEn: "First Practice",
      titleZh: "第一次练习",
      minutes: 25,
      summaryEn: "Do the smallest real practice now. A short, imperfect attempt teaches more than rereading notes.",
      summaryZh: "现在完成最小规模的真实练习。一次短而不完美的尝试，比反复读笔记更有用。",
      bodyEn: [
        `Deliberate practice has three parts: a clear target, immediate feedback, and a repeat you can adjust. Reading without acting does not create the feedback loop.`,
        `For your first attempt, shrink the scope until it can be finished in one sitting. The point is not polish; it is to see where the framework meets reality.`,
        `After the attempt, write three observations: what happened, what was hard, and what surprised you. These observations become tomorrow's practice plan.`,
      ],
      bodyZh: [
        `刻意练习由三部分组成：清晰的目标、即时的反馈、可以调整的重复。只读不练，无法形成反馈回路。`,
        `第一次尝试把范围缩小到一次能完成的程度。重点不是完美，而是看框架在哪里与现实相遇。`,
        `练习后写下三点观察：发生了什么、哪里困难、哪里出乎意料。这些观察会成为明天的练习计划。`,
      ],
      tasksEn: [
        "Complete one small real task using the framework.",
        "Record what happened, what was hard, and what surprised you.",
        "Decide what to repeat tomorrow.",
      ],
      tasksZh: [
        "用这套方法完成一件小的真实任务。",
        "记录发生了什么、哪里困难、哪里出乎意料。",
        "决定明天要重复哪一步。",
      ],
      quiz: {
        questionEn: "What is the main purpose of the first practice?",
        questionZh: "第一次练习的主要目的是什么？",
        optionsEn: ["See where the framework meets reality", "Produce a perfect result", "Finish all notes", "Pass a test"],
        optionsZh: ["看框架在哪里与现实相遇", "做出完美结果", "写完所有笔记", "通过测验"],
        answer: 0,
        explainEn: "A short, imperfect attempt reveals the gap between the framework and reality.",
        explainZh: "一次短而不完美的尝试，会暴露框架与现实之间的差距。",
      },
    },
    {
      id: "case",
      titleEn: "Applied Case",
      titleZh: "真实案例",
      minutes: 20,
      summaryEn: "Turn the practice into a reusable case you can show or reuse later.",
      summaryZh: "把练习整理成一个可以展示或日后复用的案例。",
      bodyEn: [
        `A case is your practice made durable: situation, action, result. It turns a one-off attempt into evidence you can reuse in interviews, reports, or future decisions.`,
        `Keep the case honest. Write what you actually did, not what you wish you had done. The gap between intention and action is where learning lives.`,
        `Store the case where you can find it in a month. Re-reading it later is more useful than collecting new notes you never revisit.`,
      ],
      bodyZh: [
        `案例让你的练习变得可留存：情境、行动、结果。它把一次性的尝试变成可以在面试、报告或未来决策中复用的证据。`,
        `保持案例真实。写下你实际做了什么，而不是希望做了什么。意图与行动之间的差距，正是学习发生的地方。`,
        `把案例存到一个月后还能找到的地方。之后重读它，比不断收集从不回看的笔记更有用。`,
      ],
      tasksEn: [
        "Write a one-page case: situation, action, result.",
        "Name one thing you would do differently.",
        "Save it somewhere you can find it in a month.",
      ],
      tasksZh: [
        "写一页案例：情境、行动、结果。",
        "写下一件下次会做得不一样的事。",
        "把它保存到一个月后还能找到的地方。",
      ],
      quiz: {
        questionEn: "What should a reusable case contain?",
        questionZh: "一个可复用的案例应该包含什么？",
        optionsEn: ["Situation, action, and result", "Only the result", "Only the difficulty", "A list of terms"],
        optionsZh: ["情境、行动、结果", "只有结果", "只有困难", "术语列表"],
        answer: 0,
        explainEn: "A case becomes reusable when it records what you did and what happened.",
        explainZh: "案例记录你做了什么、发生了什么，才会变得可复用。",
      },
    },
    {
      id: "review",
      titleEn: "Review & Next Step",
      titleZh: "复盘与下一步",
      minutes: 10,
      summaryEn: "Close the loop: review what changed, then set the next action before you leave.",
      summaryZh: "完成闭环：回顾发生了什么变化，然后在离开前定好下一步行动。",
      bodyEn: [
        `Learning compounds through spaced review. The final lesson is not the end; it is the point where you schedule the next touchpoint.`,
        `Compare your starting 1-5 rating with how the course feels now. The score may not have moved yet, but the next action should be concrete.`,
        `Connect the course to your growth system: turn the next action into a goal, attach it to a streak, and let the weekly review catch what sticks.`,
      ],
      bodyZh: [
        `学习通过间隔复习产生复利。最后一课不是终点，而是安排下一次接触点的时机。`,
        `把开始时的 1-5 分与现在的感受对比。分数也许还没变化，但下一步行动必须是具体的。`,
        `把课程接回成长系统：将下一步行动变成目标，挂到连续记录上，让每周复盘捕捉真正留下来的部分。`,
      ],
      tasksEn: [
        "Review your notes from this course.",
        "Set one action for next week.",
        "Update or create a growth goal with that action.",
      ],
      tasksZh: [
        "回顾这门课的所有笔记。",
        "为下周定一个行动。",
        "把该行动更新或创建为成长目标。",
      ],
      quiz: {
        questionEn: "What closes the learning loop?",
        questionZh: "什么才算真正完成学习闭环？",
        optionsEn: ["Setting a concrete next action", "Reading more resources", "Starting another course", "Deleting old notes"],
        optionsZh: ["定下一个具体行动", "读更多资料", "立刻开始下一门课", "删掉旧笔记"],
        answer: 0,
        explainEn: "The loop closes when learning becomes the next action you can take.",
        explainZh: "当学习变成下一步可执行的动作时，闭环才算完成。",
      },
    },
  ];
}

type Course = (typeof COURSE_LIBRARY)[number];

function finalizeLesson(course: Course, lesson: CourseLesson, unitId: string, type: NonNullable<CourseLesson["type"]>): CourseLesson {
  const focus = CATEGORY_FOCUS[course.category] || CATEGORY_FOCUS["soft-skill"];
  return {
    ...lesson,
    type,
    unitId,
    objectivesEn: [
      `Explain the core idea of ${course.titleEn} in your own words.`,
      `Apply one practical technique from this lesson to a real task.`,
      `Record one question you will answer through deliberate practice.`,
    ],
    objectivesZh: [
      `用自己的话解释《${course.titleZh}》的核心要点。`,
      `把本课的一个实用技巧用到真实任务中。`,
      `记录一个需要通过刻意练习回答的问题。`,
    ],
    exampleEn: `A realistic example: a professional working on ${focus.en} notices a specific gap, tries one technique from this course, and reviews the result with a concrete next step.`,
    exampleZh: `真实示例：一位在工作中练习${focus.zh}的职场人发现一个具体差距，尝试本课程的一个技巧，并带着明确的下一步回顾结果。`,
    expertTipEn: `Experts keep lessons small: one technique, one real scenario, one review. If you cannot name your next action, the lesson is not finished yet.`,
    expertTipZh: `专业学习者的做法是保持课时很小：一个技巧、一个真实场景、一次复盘。如果你说不出下一步行动，这一课还没真正完成。`,
  };
}

function makeUnitLesson(
  course: Course,
  unitId: string,
  index: number,
  id: string,
  titles: { en: string; zh: string },
  type: NonNullable<CourseLesson["type"]>,
  minutes: number,
  content: {
    summary: { en: string; zh: string };
    body: { en: string[]; zh: string[] };
    tasks: { en: string[]; zh: string[] };
    quiz: { en: string; zh: string; optionsEn: string[]; optionsZh: string[]; answer: number; explainEn: string; explainZh: string };
  }
): CourseLesson {
  const lesson: CourseLesson = {
    id,
    titleEn: titles.en,
    titleZh: titles.zh,
    minutes,
    summaryEn: content.summary.en,
    summaryZh: content.summary.zh,
    bodyEn: content.body.en,
    bodyZh: content.body.zh,
    tasksEn: content.tasks.en,
    tasksZh: content.tasks.zh,
    quiz: {
      questionEn: content.quiz.en,
      questionZh: content.quiz.zh,
      optionsEn: content.quiz.optionsEn,
      optionsZh: content.quiz.optionsZh,
      answer: content.quiz.answer,
      explainEn: content.quiz.explainEn,
      explainZh: content.quiz.explainZh,
    },
  };
  return finalizeLesson(course, lesson, unitId, type);
}

function buildUnits(course: Course): CourseUnit[] {
  const focus = CATEGORY_FOCUS[course.category] || CATEGORY_FOCUS["soft-skill"];
  const foundation = buildLessons(course).map((lesson, i) =>
    finalizeLesson(course, lesson, "foundation", i === 4 ? "reflection" : i === 3 ? "example" : i === 2 ? "practice" : "foundation")
  );
  const skill = [
    makeUnitLesson(course, "skill", 0, "skill-1", { en: "Core Technique", zh: "核心技术" }, "concept", 15, {
      summary: { en: `Learn the one technique that makes ${course.titleEn} practical.`, zh: `学习让《${course.titleZh}》真正可用的一个核心技术。` },
      body: {
        en: [
          `The core technique of ${course.titleEn} is a repeatable action, not a general principle. Find the smallest step that produces visible progress.`,
          `For your context, the focus is ${focus.en}. A technique becomes yours only after you use it three times in different situations.`,
          `Write the technique as a command: "When X happens, do Y." This makes it easy to notice, practice, and improve.`,
        ],
        zh: [
          `《${course.titleZh}》的核心技术是一个可重复的动作，而不是泛泛的原则。找到能带来可见进展的最小步骤。`,
          `结合你的场景，重点是${focus.zh}。只有在三种不同情境中使用三次，技巧才真正属于你。`,
          `把技巧写成指令：“当 X 发生时，做 Y。”这样更容易识别、练习和改进。`,
        ],
      },
      tasks: {
        en: ["Name the core technique in one sentence.", "Use it once in a low-risk situation.", "Write what changed after the attempt."],
        zh: ["用一句话说出核心技术。", "在低风险场景中使用一次。", "写下尝试后发生了什么变化。"],
      },
      quiz: {
        en: "When does a technique become yours?",
        zh: "技巧什么时候才真正属于你？",
        optionsEn: ["After three uses in different situations", "After reading about it", "After taking notes", "After one perfect attempt"],
        optionsZh: ["在三种情境下使用三次后", "读过相关介绍后", "做完笔记后", "一次完美尝试后"],
        answer: 0,
        explainEn: "Repeated use in different contexts turns knowledge into skill.",
        explainZh: "在不同情境中重复使用，才能把知识变成技能。",
      },
    }),
    makeUnitLesson(course, "skill", 1, "skill-2", { en: "Toolkit & Scripts", zh: "工具与话术" }, "example", 15, {
      summary: { en: "Build a small toolkit of scripts and templates you can reuse.", zh: "建立一套可复用的工具和表达模板。" },
      body: {
        en: [
          `Professionals reuse tools instead of improvising every time. For ${course.titleEn}, your toolkit can include templates, checklists, and short scripts.`,
          `Keep each tool short enough to use under pressure. If it takes longer to find than to use, simplify it.`,
          `Test each tool in one real scenario, then revise it once based on what happened.`,
        ],
        zh: [
          `专业人士复用工具，而不是每次都即兴发挥。针对《${course.titleZh}》，你的工具箱可以包含模板、清单和简短话术。`,
          `每个工具都要短到压力下也能使用。如果找工具比用工具还久，就说明需要简化。`,
          `在一个真实场景中测试每个工具，再根据结果修订一次。`,
        ],
      },
      tasks: {
        en: ["Create one reusable script or checklist.", "Use it in a real situation this week.", "Revise it based on one observation."],
        zh: ["创建一个可复用的话术或清单。", "本周在真实场景中使用它。", "根据一个观察修订它。"],
      },
      quiz: {
        en: "What makes a toolkit usable?",
        zh: "什么让工具箱真正可用？",
        optionsEn: ["Short enough to use under pressure", "Very detailed", "Long and comprehensive", "Hidden in a folder"],
        optionsZh: ["短到压力下也能用", "非常详细", "又长又全面", "放在很难找到的地方"],
        answer: 0,
        explainEn: "A tool only works when it is easy to access and quick to use.",
        explainZh: "工具只有在容易找到、能快速使用时才真正有效。",
      },
    }),
    makeUnitLesson(course, "skill", 2, "skill-3", { en: "Worked Scenario", zh: "场景演练" }, "practice", 20, {
      summary: { en: "Step through a realistic scenario and make your choices explicit.", zh: "走一遍真实场景，并把你的选择显性化。" },
      body: {
        en: [
          `A worked scenario shows how the technique behaves under pressure. Read the situation, pause, and decide what you would do before reading the recommended response.`,
          `Compare your choice with the recommended response. The difference is your learning gap, not a failure.`,
          `Repeat with a second scenario where the context is different but the principle is the same.`,
        ],
        zh: [
          `场景演练展示技巧在压力下的表现。先阅读情境、暂停并做出你的选择，再查看推荐做法。`,
          `把你的选择与推荐做法对比。差异是学习差距，不是失败。`,
          `换一个情境不同、原则相同的场景再练一次。`,
        ],
      },
      tasks: {
        en: ["Read one scenario and write your response.", "Compare it with the recommended response.", "Name the principle that explains the gap."],
        zh: ["读一个场景并写下你的回应。", "与推荐回应对比。", "说出解释差距的原则。"],
      },
      quiz: {
        en: "What is the goal of a worked scenario?",
        zh: "场景演练的目标是什么？",
        optionsEn: ["Reveal the gap between instinct and technique", "Score a perfect answer", "Memorize responses", "Avoid real practice"],
        optionsZh: ["暴露直觉与技巧之间的差距", "拿到满分", "背下回应", "避开真实练习"],
        answer: 0,
        explainEn: "The gap between what you would do and what works is where learning happens.",
        explainZh: "你会怎么做与有效做法之间的差距，正是学习发生的地方。",
      },
    }),
    makeUnitLesson(course, "skill", 3, "skill-4", { en: "Micro-Practice", zh: "微练习" }, "practice", 10, {
      summary: { en: "Train the skill in small, repeatable daily doses.", zh: "用短小、可重复的每日练习训练技能。" },
      body: {
        en: [
          `Micro-practice is 5-15 minutes of focused repetition. It builds automaticity faster than long, infrequent sessions.`,
          `For ${course.titleEn}, choose one micro-drill: a short conversation, a review of one case, or one deliberate attempt.`,
          `Track the number of repetitions, not how you feel. Volume with feedback is what changes behavior.`,
        ],
        zh: [
          `微练习是 5-15 分钟的专注重复，比又长又不频繁的训练更快建立自动化。`,
          `针对《${course.titleZh}》，选择一个微训练：一次简短对话、一个案例复盘，或一次刻意尝试。`,
          `记录重复次数，而不是主观感受。带反馈的数量才会改变行为。`,
        ],
      },
      tasks: {
        en: ["Choose one micro-drill for this skill.", "Do it three times this week.", "Record the result after each attempt."],
        zh: ["为这项技能选一个微训练。", "本周完成三次。", "每次尝试后记录结果。"],
      },
      quiz: {
        en: "What should you track in micro-practice?",
        zh: "微练习中应该记录什么？",
        optionsEn: ["Repetitions with feedback", "How tired you feel", "How many notes you wrote", "How often you procrastinated"],
        optionsZh: ["带反馈的重复次数", "有多累", "写了几页笔记", "拖延了几次"],
        answer: 0,
        explainEn: "Repetition with feedback is what builds durable skill.",
        explainZh: "带反馈的重复才能建立持久技能。",
      },
    }),
  ];

  const applied = [
    makeUnitLesson(course, "applied", 0, "apply-1", { en: "Role Simulation", zh: "角色模拟" }, "practice", 20, {
      summary: { en: "Practice the skill from the perspective of the role you are preparing for.", zh: "从你准备胜任的角色视角练习这项技能。" },
      body: {
        en: [
          `Role simulation asks: "What would a strong professional in this area do?" Then you try that behavior yourself.`,
          `For ${course.titleEn}, simulate a realistic situation: a meeting, a decision, a draft, or a difficult conversation.`,
          `After the simulation, compare your behavior with the professional standard and choose one adjustment for the next round.`,
        ],
        zh: [
          `角色模拟问的是：“这个领域的优秀专业人士会怎么做？”然后由你亲自尝试这种行为。`,
          `针对《${course.titleZh}》，模拟一个真实情境：会议、决策、草稿或困难对话。`,
          `模拟后把你的行为与专业标准对比，并为下一轮选择一个调整点。`,
        ],
      },
      tasks: {
        en: ["Choose one realistic role scenario.", "Run a 10-minute simulation.", "List one adjustment for the next round."],
        zh: ["选择一个真实角色场景。", "进行 10 分钟模拟。", "列出下一轮的一个调整点。"],
      },
      quiz: {
        en: "What makes role simulation effective?",
        zh: "什么让角色模拟有效？",
        optionsEn: ["Trying the behavior and adjusting", "Watching someone else", "Writing about it", "Avoiding difficult situations"],
        optionsZh: ["亲自尝试并调整", "看别人做", "写下来", "避开困难情境"],
        answer: 0,
        explainEn: "Simulation works when you perform the behavior and then adjust it.",
        explainZh: "模拟在亲自执行并调整时才有效。",
      },
    }),
    makeUnitLesson(course, "applied", 1, "apply-2", { en: "Feedback Loop", zh: "反馈回路" }, "concept", 15, {
      summary: { en: "Build a fast feedback loop so every attempt teaches you something.", zh: "建立快速反馈回路，让每次尝试都有收获。" },
      body: {
        en: [
          `A feedback loop has four steps: do, observe, adjust, repeat. The shorter the loop, the faster you improve.`,
          `In ${course.titleEn}, feedback can come from a mentor, a peer, a result, or your own review of a recording.`,
          `Ask one specific question per loop, such as "Did my message change the decision?" instead of "Was it okay?"`,
        ],
        zh: [
          `反馈回路有四个步骤：行动、观察、调整、重复。回路越短，提升越快。`,
          `在《${course.titleZh}》中，反馈可以来自导师、同伴、结果，或你自己对录音的复盘。`,
          `每个回路只问一个具体问题，比如“我的表达是否改变了决策？”，而不是“还可以吗？”`,
        ],
      },
      tasks: {
        en: ["Run one feedback loop today.", "Ask one specific question.", "Make one adjustment before the next attempt."],
        zh: ["今天跑一次反馈回路。", "问一个具体问题。", "在下一次尝试前做一个调整。"],
      },
      quiz: {
        en: "What shortens the learning curve?",
        zh: "什么能缩短学习曲线？",
        optionsEn: ["A fast feedback loop", "Longer study sessions", "More passive reading", "Avoiding mistakes"],
        optionsZh: ["快速反馈回路", "更长的学习时段", "更多被动阅读", "避免犯错"],
        answer: 0,
        explainEn: "Short loops let you adjust before bad habits become automatic.",
        explainZh: "短回路让你在坏习惯变成自动反应前及时调整。",
      },
    }),
    makeUnitLesson(course, "applied", 2, "apply-3", { en: "Real Project Sprint", zh: "真实项目冲刺" }, "practice", 30, {
      summary: { en: "Use a one-week sprint to apply the course to something real.", zh: "用一周冲刺把课程应用到真实项目上。" },
      body: {
        en: [
          `A sprint turns learning into output. Choose a small project that uses ${course.titleEn} and can be finished in one week.`,
          `Define one deliverable, one deadline, and one review point. Scope matters more than size.`,
          `At the end, write a short retrospective: what worked, what blocked you, and what you will repeat next week.`,
        ],
        zh: [
          `冲刺把学习变成产出。选择一个小项目，能够在一周内完成，并用到《${course.titleZh}》。`,
          `定义一份交付物、一个截止时间和一个复盘节点。范围比规模更重要。`,
          `结束时写一份简短复盘：什么有效、什么阻碍了你、下周会重复什么。`,
        ],
      },
      tasks: {
        en: ["Pick a one-week project using this skill.", "Define one deliverable and deadline.", "Write a 5-line retrospective."],
        zh: ["选一个使用这项技能的一周项目。", "定义一份交付物和截止时间。", "写五行复盘。"],
      },
      quiz: {
        en: "What makes a learning sprint effective?",
        zh: "什么让学习冲刺有效？",
        optionsEn: ["A real deliverable and a deadline", "A long to-do list", "More resources to read", "Waiting for perfect conditions"],
        optionsZh: ["真实交付物和截止时间", "长长的待办清单", "更多阅读资源", "等待完美条件"],
        answer: 0,
        explainEn: "A concrete deliverable forces you to apply the skill.",
        explainZh: "具体交付物会迫使你应用技能。",
      },
    }),
    makeUnitLesson(course, "applied", 3, "apply-4", { en: "Portfolio Proof", zh: "成果作品集" }, "reflection", 15, {
      summary: { en: "Turn your sprint output into evidence you can reuse later.", zh: "把冲刺产出变成日后可复用的证据。" },
      body: {
        en: [
          `Portfolio proof is one page that shows situation, action, result, and learning. It turns course output into career evidence.`,
          `Keep it specific: name the task, the technique you used, and the measurable result.`,
          `Store it with your other cases so a future interview or project can reference it.`,
        ],
        zh: [
          `作品集证据是一页纸：情境、行动、结果和学习。它把课程产出变成职业证据。`,
          `保持具体：说明任务、你使用的技巧和可衡量的结果。`,
          `把它和其他案例放在一起，未来面试或项目可以参考。`,
        ],
      },
      tasks: {
        en: ["Write a one-page proof of your sprint.", "Include a measurable result.", "Save it with your other cases."],
        zh: ["为冲刺写一页证据。", "包含一个可衡量结果。", "与其他案例一起保存。"],
      },
      quiz: {
        en: "What should portfolio proof contain?",
        zh: "作品集证据应该包含什么？",
        optionsEn: ["Situation, action, result, and learning", "Only positive feelings", "Only the final grade", "A list of courses taken"],
        optionsZh: ["情境、行动、结果和学习", "只有积极感受", "只有最终分数", "上过的课程列表"],
        answer: 0,
        explainEn: "Concrete evidence is more useful than feelings or course lists.",
        explainZh: "具体证据比感受或课程列表更有用。",
      },
    }),
  ];

  const consolidate = [
    makeUnitLesson(course, "consolidation", 0, "master-1", { en: "Spaced Review", zh: "间隔复习" }, "reflection", 10, {
      summary: { en: "Schedule short reviews so the skill survives the week.", zh: "安排短复习，让技能撑过这一周。" },
      body: {
        en: [
          `Spaced review means returning to the skill after a delay. It strengthens memory far more than cramming.`,
          `Use a simple rhythm: review tomorrow, again in three days, then in one week.`,
          `Each review should be active: recall the technique, use it once, and note what changed.`,
        ],
        zh: [
          `间隔复习意味着隔一段时间再回到技能本身。它比突击复习更能巩固记忆。`,
          `使用简单节奏：明天复习一次，三天后再一次，一周后再一次。`,
          `每次复习都要主动：回忆技巧、使用一次、记录变化。`,
        ],
      },
      tasks: {
        en: ["Schedule three review dates.", "Do one active recall now.", "Use the skill once during review."],
        zh: ["安排三个复习日期。", "现在做一次主动回忆。", "复习时使用一次技能。"],
      },
      quiz: {
        en: "Why does spaced review work?",
        zh: "为什么间隔复习有效？",
        optionsEn: ["It strengthens memory over time", "It feels easy", "It avoids real practice", "It replaces feedback"],
        optionsZh: ["它随时间强化记忆", "它感觉轻松", "它避开真实练习", "它替代反馈"],
        answer: 0,
        explainEn: "Delayed active recall strengthens durable memory.",
        explainZh: "延迟的主动回忆能强化持久记忆。",
      },
    }),
    makeUnitLesson(course, "consolidation", 1, "master-2", { en: "Checkpoint", zh: "阶段检查" }, "checkpoint", 15, {
      summary: { en: "Test yourself on the whole course and close remaining gaps.", zh: "测试整门课程，并补上剩余差距。" },
      body: {
        en: [
          `This checkpoint combines the core technique, toolkit, scenario, and sprint into one realistic task.`,
          `Work through it without notes first. Then compare with the material and list exactly which parts need review.`,
          `A checkpoint is a diagnosis, not a grade. Use the gaps to decide your next practice session.`,
        ],
        zh: [
          `本次阶段检查把核心技术、工具箱、场景和冲刺整合为一个真实任务。`,
          `先不看笔记完成它。再对照材料，列出具体需要复习的部分。`,
          `阶段检查是诊断，不是分数。用差距决定下一次练习内容。`,
        ],
      },
      tasks: {
        en: ["Complete the checkpoint without notes.", "Compare with the course material.", "List two gaps to review."],
        zh: ["不看笔记完成阶段检查。", "对照课程材料。", "列出两个需要复习的差距。"],
      },
      quiz: {
        en: "What is a checkpoint for?",
        zh: "阶段检查的目的是什么？",
        optionsEn: ["Diagnosing which gaps to review", "Scoring your worth", "Repeating easy content", "Proving you are done"],
        optionsZh: ["诊断需要复习的差距", "给能力打分", "重复简单内容", "证明已经学完"],
        answer: 0,
        explainEn: "Checkpoints guide the next round of deliberate practice.",
        explainZh: "阶段检查指引下一轮刻意练习。",
      },
    }),
    makeUnitLesson(course, "consolidation", 2, "master-3", { en: "Next Level", zh: "下一级" }, "reflection", 10, {
      summary: { en: "Define the next harder version of this skill.", zh: "定义这项技能的下一级挑战。" },
      body: {
        en: [
          `A skill is a ladder. The next level is a slightly harder scenario, a tighter deadline, or a higher-stakes audience.`,
          `For ${course.titleEn}, write one next-level challenge you can attempt in the coming month.`,
          `Connect it to a goal and a course or resource that supports it, so the path continues.`,
        ],
        zh: [
          `技能像梯子。下一级是稍难的情境、更紧的期限，或更有挑战的受众。`,
          `针对《${course.titleZh}》，写下一个下个月可以尝试的下一级挑战。`,
          `把它连接到一个目标和相应资源，让路径延续。`,
        ],
      },
      tasks: {
        en: ["Write one next-level challenge.", "Set a month for it.", "Link it to a goal."],
        zh: ["写下一个下一级挑战。", "设定完成月份。", "连接到目标。"],
      },
      quiz: {
        en: "What is the next level of a skill?",
        zh: "技能的下一级是什么？",
        optionsEn: ["A slightly harder realistic challenge", "The same task repeated forever", "More passive content", "A perfect score on old material"],
        optionsZh: ["稍难的真实挑战", "永远重复同一任务", "更多被动内容", "在旧材料上拿满分"],
        answer: 0,
        explainEn: "Slightly harder challenges keep growth compounding.",
        explainZh: "稍难一点的挑战让成长持续复利。",
      },
    }),
  ];

  return [
    { id: "foundation", titleEn: "Foundation", titleZh: "基础入门", titleJa: "基礎", subtitleEn: "Set goals and learn the core framework.", subtitleZh: "設定目標，掌握核心框架。", subtitleJa: "目標を設定し、中核フレームワークを学びます。", lessons: foundation },
    { id: "skill", titleEn: "Skill Building", titleZh: "技能进阶", titleJa: "スキル強化", subtitleEn: "Turn the framework into reusable tools.", subtitleZh: "把框架变成可复用的工具。", subtitleJa: "フレームワークを再利用可能なツールに変えます。", lessons: skill },
    { id: "applied", titleEn: "Applied Mastery", titleZh: "实战运用", titleJa: "実践応用", subtitleEn: "Simulate, sprint, and produce evidence.", subtitleZh: "模拟、冲刺并产出证据。", subtitleJa: "シミュレーション、スプリント、成果物づくりに取り組みます。", lessons: applied },
    { id: "consolidation", titleEn: "Consolidation", titleZh: "巩固提升", titleJa: "定着", subtitleEn: "Review, check, and define the next level.", subtitleZh: "复习、检查并定义下一级。", subtitleJa: "復習し、確認し、次のレベルを決めます。", lessons: consolidate },
  ];
}

export function getCourseContent(courseId: string): CourseContent | null {
  const course = COURSE_LIBRARY.find((c) => c.id === courseId);
  if (!course) return null;
  const units = buildUnits(course);
  return {
    courseId: course.id,
    introEn: `A practical in-app course to develop ${course.titleEn}. It is built from the recommendation "${course.whyEn}" and broken into short, doable lessons.`,
    introZh: `一门在工具内完成的实战课程，围绕《${course.titleZh}》展开。它来自推荐理由“${course.whyZh}”，并拆成短小、可完成的课时。`,
    lessons: units.flatMap((unit) => unit.lessons),
    units,
  };
}

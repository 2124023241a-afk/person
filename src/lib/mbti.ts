export type MBTIDimension = "EI" | "SN" | "TF" | "JP";

export interface MBTIQuestion {
  id: number;
  dimension: MBTIDimension;
  pole: string;
  text: string;
}

export const MBTI_POLES: Record<string, { en: string; zh: string; ja: string; descEn: string; descZh: string; descJa: string; strengthEn: string; strengthZh: string; strengthJa: string; growthEn: string; growthZh: string; growthJa: string }> = {
  E: {
    en: "Extraversion", zh: "外向", ja: "外向性",
    descEn: "You recharge and generate energy through interaction with others and often think out loud.",
    descZh: "你通过与人互动恢复能量，习惯在交流中思考。",
    descJa: "人との交流でエネルギーを回復し、話しながら考える傾向があります。",
    strengthEn: "Energizes groups and moves conversations forward",
    strengthZh: "带动氛围，推进群体讨论",
    strengthJa: "場の雰囲気を高め、会話を前に進める",
    growthEn: "Practice giving yourself quiet time to reflect before deciding",
    growthZh: "做决定前给自己留出安静的思考时间",
    growthJa: "決断の前に静かに考える時間をつくる",
  },
  I: {
    en: "Introversion", zh: "内向", ja: "内向性",
    descEn: "You recharge in quiet settings and prefer depth over breadth in your contacts.",
    descZh: "你在安静环境中恢复能量，偏好深度而非广度的交流。",
    descJa: "静かな環境でエネルギーを回復し、広さよりも深さを好みます。",
    strengthEn: "Thinks deeply and listens carefully",
    strengthZh: "深度思考，善于倾听",
    strengthJa: "深く考え、丁寧に聴く",
    growthEn: "Practice speaking up early, even with incomplete ideas",
    growthZh: "即使想法不完整，也练习尽早表达",
    growthJa: "考えがまとまらなくても早めに発言する練習をする",
  },
  S: {
    en: "Sensing", zh: "感觉", ja: "感覚",
    descEn: "You trust concrete facts, experience, and practical details.",
    descZh: "你相信具体事实、过往经验与实际细节。",
    descJa: "具体的な事実、経験、実践的な細部を信頼します。",
    strengthEn: "Reliable with facts and step-by-step execution",
    strengthZh: "对事实可靠，擅长按步骤执行",
    strengthJa: "事実に基づいて確実に、段階的に進める",
    growthEn: "Practice exploring possibilities beyond the current plan",
    growthZh: "练习在现有计划之外探索可能性",
    growthJa: "現在の計画の先にある可能性を探る練習をする",
  },
  N: {
    en: "Intuition", zh: "直觉", ja: "直感",
    descEn: "You focus on patterns, possibilities, and the bigger picture.",
    descZh: "你关注模式、可能性与更大的图景。",
    descJa: "パターン、可能性、大きな全体像に注目します。",
    strengthEn: "Connects abstract ideas and future scenarios",
    strengthZh: "连接抽象概念与未来场景",
    strengthJa: "抽象的なアイデアと未来のシナリオを結びつける",
    growthEn: "Practice grounding ideas in concrete evidence and action",
    growthZh: "练习把想法落到具体证据与行动上",
    growthJa: "アイデアを具体的な証拠と行動に落とし込む練習をする",
  },
  T: {
    en: "Thinking", zh: "思考", ja: "思考",
    descEn: "You prioritize logic, consistency, and objective analysis in decisions.",
    descZh: "做决定时优先考虑逻辑、一致性与客观分析。",
    descJa: "決定では論理、一貫性、客観的な分析を優先します。",
    strengthEn: "Keeps decisions clear and evidence-based",
    strengthZh: "决策清晰，基于证据",
    strengthJa: "証拠に基づいた明確な判断をする",
    growthEn: "Practice acknowledging the emotional impact of decisions",
    growthZh: "练习体察决定对他人情绪的影响",
    growthJa: "決定が人の感情に与える影響を意識する練習をする",
  },
  F: {
    en: "Feeling", zh: "情感", ja: "感情",
    descEn: "You prioritize values, harmony, and the needs of people involved.",
    descZh: "你优先考虑价值观、和谐与相关人员的需要。",
    descJa: "価値観、調和、関わる人々のニーズを優先します。",
    strengthEn: "Builds trust and keeps relationships warm",
    strengthZh: "建立信任，维护温暖的关系",
    strengthJa: "信頼を築き、温かい関係を保つ",
    growthEn: "Practice separating personal feelings from objective criteria",
    growthZh: "练习把个人感受与客观标准分开",
    growthJa: "個人的な感情と客観的な基準を分ける練習をする",
  },
  J: {
    en: "Judging", zh: "判断", ja: "判断",
    descEn: "You prefer structure, planning, and closure.",
    descZh: "你喜欢结构、计划与闭环。",
    descJa: "構造、計画、完了を好みます。",
    strengthEn: "Moves plans to completion reliably",
    strengthZh: "把计划可靠地推进到完成",
    strengthJa: "計画を確実に完了まで進める",
    growthEn: "Practice tolerating ambiguity and open options",
    growthZh: "练习接纳不确定性与开放选项",
    growthJa: "不確かさと選択肢の余地を受け入れる練習をする",
  },
  P: {
    en: "Perceiving", zh: "知觉", ja: "知覚",
    descEn: "You prefer flexibility, spontaneity, and keeping options open.",
    descZh: "你喜欢灵活、即兴并保留更多选择。",
    descJa: "柔軟性、即興性、選択肢を広げることを好みます。",
    strengthEn: "Adapts quickly and keeps possibilities alive",
    strengthZh: "快速适应，保留可能性",
    strengthJa: "素早く適応し、可能性を保つ",
    growthEn: "Practice committing to deadlines and closure",
    growthZh: "练习对截止日期和闭环作出承诺",
    growthJa: "締め切りと完了へのコミットを練習する",
  },
};

export const mbtiQuestions: MBTIQuestion[] = [
  { id: 1, dimension: "EI", pole: "E", text: "I feel energized by being around other people and active in group settings." },
  { id: 2, dimension: "EI", pole: "E", text: "I usually speak up early when I am in a new group." },
  { id: 3, dimension: "EI", pole: "E", text: "I enjoy brainstorming out loud with others." },
  { id: 4, dimension: "EI", pole: "E", text: "My best ideas often come from talking things through with people." },
  { id: 5, dimension: "EI", pole: "I", text: "I need quiet time alone to recharge after social events." },
  { id: 6, dimension: "EI", pole: "I", text: "I prefer to think something through before discussing it." },
  { id: 7, dimension: "EI", pole: "I", text: "I focus better when I work on my own without interruption." },
  { id: 8, dimension: "SN", pole: "S", text: "I trust concrete facts and what has worked before more than abstract possibilities." },
  { id: 9, dimension: "SN", pole: "S", text: "I prefer clear, step-by-step instructions over open-ended exploration." },
  { id: 10, dimension: "SN", pole: "S", text: "I notice practical details that others often miss." },
  { id: 11, dimension: "SN", pole: "S", text: "I feel most confident when I can rely on past experience." },
  { id: 12, dimension: "SN", pole: "N", text: "I enjoy thinking about what could be possible in the future." },
  { id: 13, dimension: "SN", pole: "N", text: "I often make connections between ideas that seem unrelated." },
  { id: 14, dimension: "SN", pole: "N", text: "I prefer exploring new concepts over following a fixed procedure." },
  { id: 15, dimension: "TF", pole: "T", text: "When deciding, I first look for the most logical option, even if it is not the most popular." },
  { id: 16, dimension: "TF", pole: "T", text: "I can stay objective when others are emotional about a decision." },
  { id: 17, dimension: "TF", pole: "T", text: "I give feedback based on evidence rather than how it will feel." },
  { id: 18, dimension: "TF", pole: "T", text: "I prefer decisions that are fair and consistent over personally kind." },
  { id: 19, dimension: "TF", pole: "F", text: "I weigh how a decision will affect people's feelings before choosing." },
  { id: 20, dimension: "TF", pole: "F", text: "I find it natural to consider group harmony before pushing my point." },
  { id: 21, dimension: "TF", pole: "F", text: "When giving feedback, I care about protecting the other person's feelings." },
  { id: 22, dimension: "JP", pole: "J", text: "I like to plan things in advance and stick to the plan." },
  { id: 23, dimension: "JP", pole: "J", text: "I feel more comfortable when decisions are made and closed." },
  { id: 24, dimension: "JP", pole: "J", text: "I keep a schedule and dislike last-minute changes." },
  { id: 25, dimension: "JP", pole: "J", text: "I prefer finishing tasks early over leaving them open." },
  { id: 26, dimension: "JP", pole: "P", text: "I like to keep options open and decide at the last minute." },
  { id: 27, dimension: "JP", pole: "P", text: "I adapt easily when plans change at the last moment." },
  { id: 28, dimension: "JP", pole: "P", text: "I am comfortable leaving work in progress while exploring new ideas." },
  { id: 29, dimension: "EI", pole: "E", text: "I feel more productive after interacting with people during the day." },
  { id: 30, dimension: "EI", pole: "E", text: "I naturally introduce myself and start conversations in social settings." },
  { id: 31, dimension: "EI", pole: "E", text: "I prefer lively group activities over quiet solo hobbies." },
  { id: 32, dimension: "EI", pole: "E", text: "Talking through a problem with someone helps me clarify my thinking." },
  { id: 33, dimension: "EI", pole: "I", text: "I feel drained after long periods of socializing, even with people I like." },
  { id: 34, dimension: "EI", pole: "I", text: "I often prepare what I want to say before calling or meeting someone." },
  { id: 35, dimension: "EI", pole: "I", text: "I enjoy solitary hobbies that let me focus without interruption." },
  { id: 36, dimension: "EI", pole: "I", text: "I would rather write a message than have an impromptu call." },
  { id: 37, dimension: "EI", pole: "I", text: "My best concentration happens when I am alone." },
  { id: 38, dimension: "SN", pole: "S", text: "I prefer working with real examples over hypothetical scenarios." },
  { id: 39, dimension: "SN", pole: "S", text: "I remember specific facts and figures better than general themes." },
  { id: 40, dimension: "SN", pole: "S", text: "I like instructions that are detailed and specific." },
  { id: 41, dimension: "SN", pole: "S", text: "I trust experience over theory when they disagree." },
  { id: 42, dimension: "SN", pole: "N", text: "I often think several steps ahead and imagine different outcomes." },
  { id: 43, dimension: "SN", pole: "N", text: "I enjoy learning new frameworks even when I have no immediate use for them." },
  { id: 44, dimension: "SN", pole: "N", text: "I get excited by abstract ideas and metaphors." },
  { id: 45, dimension: "SN", pole: "N", text: "I prefer starting with the big picture before looking at details." },
  { id: 46, dimension: "SN", pole: "N", text: "I notice underlying patterns quickly, even in unfamiliar situations." },
  { id: 47, dimension: "TF", pole: "T", text: "I can separate my personal feelings from the best answer." },
  { id: 48, dimension: "TF", pole: "T", text: "I enjoy debates where ideas are tested with logic." },
  { id: 49, dimension: "TF", pole: "T", text: "I make decisions faster when I have clear criteria." },
  { id: 50, dimension: "TF", pole: "T", text: "I prefer a correct but blunt answer over a pleasant but vague one." },
  { id: 51, dimension: "TF", pole: "F", text: "I often notice when someone in the group feels left out." },
  { id: 52, dimension: "TF", pole: "F", text: "I value kindness over being right in most conflicts." },
  { id: 53, dimension: "TF", pole: "F", text: "Praise and appreciation matter more to me than formal logic." },
  { id: 54, dimension: "TF", pole: "F", text: "I make important decisions by checking how they feel to the people involved." },
  { id: 55, dimension: "TF", pole: "F", text: "I tend to protect harmony, even when I disagree." },
  { id: 56, dimension: "JP", pole: "J", text: "I make to-do lists and feel uneasy when I cannot follow them." },
  { id: 57, dimension: "JP", pole: "J", text: "I prefer clear deadlines over open-ended tasks." },
  { id: 58, dimension: "JP", pole: "J", text: "I like to close small decisions quickly so I can move on." },
  { id: 59, dimension: "JP", pole: "J", text: "I feel more settled when my workspace and schedule are organized." },
  { id: 60, dimension: "JP", pole: "P", text: "I often start tasks without knowing exactly how they will end." },
  { id: 61, dimension: "JP", pole: "P", text: "I enjoy improvising more than rehearsing." },
  { id: 62, dimension: "JP", pole: "P", text: "I prefer flexible deadlines that can shift with new information." },
  { id: 63, dimension: "JP", pole: "P", text: "I keep many projects open at once and revisit them." },
  { id: 64, dimension: "JP", pole: "P", text: "I am comfortable changing a plan mid-way when something better appears." },
];

export interface MBTIScores {
  type: string;
  eScore: number;
  iScore: number;
  sScore: number;
  nScore: number;
  tScore: number;
  fScore: number;
  jScore: number;
  pScore: number;
}

export function computeMBTIScores(answers: Array<{ questionId: number; score: number }>): MBTIScores {
  const byPole: Record<string, number[]> = {};
  for (const q of mbtiQuestions) {
    const a = answers.find((x) => x.questionId === q.id);
    if (a) (byPole[q.pole] = byPole[q.pole] || []).push(a.score);
  }
  const avg = (arr: number[] | undefined) => (arr && arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 3);
  const e = avg(byPole.E), i = avg(byPole.I);
  const s = avg(byPole.S), n = avg(byPole.N);
  const t = avg(byPole.T), f = avg(byPole.F);
  const j = avg(byPole.J), p = avg(byPole.P);
  const pick = (a: number, b: number, letterA: string, letterB: string) => (a >= b ? letterA : letterB);
  return {
    type: pick(e, i, "E", "I") + pick(s, n, "S", "N") + pick(t, f, "T", "F") + pick(j, p, "J", "P"),
    eScore: e, iScore: i, sScore: s, nScore: n, tScore: t, fScore: f, jScore: j, pScore: p,
  };
}

export interface MBTILetterResult {
  dimension: MBTIDimension;
  letter: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  percentA: number;
  percentB: number;
  clarity: number;
}

export interface MBTIReport {
  type: string;
  letters: MBTILetterResult[];
  summaryEn: string;
  summaryZh: string;
  summaryJa: string;
  strengthsEn: string[];
  strengthsZh: string[];
  strengthsJa: string[];
  growthEn: string[];
  growthZh: string[];
  growthJa: string[];
  careerHints: string[];
}

export const MBTI_ROLE_MAP: Record<string, string[]> = {
  ESTJ: ["operations-coordinator", "people-manager"],
  ESFJ: ["teacher-trainer", "people-manager"],
  ENTJ: ["entrepreneur", "product-manager"],
  ENFJ: ["people-manager", "consultant-coach"],
  ISTJ: ["operations-coordinator", "data-analyst"],
  ISFJ: ["teacher-trainer", "consultant-coach"],
  INTJ: ["researcher-scientist", "software-engineer"],
  INFJ: ["consultant-coach", "creative-writer"],
  ESTP: ["sales-account-manager", "entrepreneur"],
  ESFP: ["sales-account-manager", "teacher-trainer"],
  ENTP: ["entrepreneur", "product-manager"],
  ENFP: ["creative-writer", "teacher-trainer"],
  ISTP: ["software-engineer", "data-analyst"],
  ISFP: ["ux-designer", "creative-writer"],
  INTP: ["researcher-scientist", "software-engineer"],
  INFP: ["creative-writer", "consultant-coach"],
};

export function buildMBTIReport(scores: MBTIScores): MBTIReport {
  const dims: Array<{ dimension: MBTIDimension; a: string; b: string; scoreA: number; scoreB: number }> = [
    { dimension: "EI", a: "E", b: "I", scoreA: scores.eScore, scoreB: scores.iScore },
    { dimension: "SN", a: "S", b: "N", scoreA: scores.sScore, scoreB: scores.nScore },
    { dimension: "TF", a: "T", b: "F", scoreA: scores.tScore, scoreB: scores.fScore },
    { dimension: "JP", a: "J", b: "P", scoreA: scores.jScore, scoreB: scores.pScore },
  ];
  const letters: MBTILetterResult[] = dims.map((d) => {
    const letter = d.scoreA >= d.scoreB ? d.a : d.b;
    const total = d.scoreA + d.scoreB || 1;
    const percentA = Math.round((d.scoreA / total) * 100);
    const percentB = 100 - percentA;
    return {
      dimension: d.dimension,
      letter,
      labelEn: MBTI_POLES[letter].en,
      labelZh: MBTI_POLES[letter].zh,
      labelJa: MBTI_POLES[letter].ja,
      percentA,
      percentB,
      clarity: Math.round(Math.abs(percentA - percentB) / 2),
    };
  });
  const chosen = letters.map((l) => l.letter);
  const labelsEn = chosen.map((c) => MBTI_POLES[c].en).join(" · ");
  const labelsZh = chosen.map((c) => MBTI_POLES[c].zh).join(" · ");
  const labelsJa = chosen.map((c) => MBTI_POLES[c].ja).join(" · ");
  const summaryEn = `${scores.type} · ${labelsEn}. ${chosen.map((c) => MBTI_POLES[c].descEn).join(" ")}`;
  const summaryZh = `${scores.type} · ${labelsZh}。${chosen.map((c) => MBTI_POLES[c].descZh).join("")}`;
  const summaryJa = `${scores.type}・${labelsJa}。${chosen.map((c) => MBTI_POLES[c].descJa).join("")}`;
  return {
    type: scores.type,
    letters,
    summaryEn,
    summaryZh,
    summaryJa,
    strengthsEn: chosen.map((c) => MBTI_POLES[c].strengthEn),
    strengthsZh: chosen.map((c) => MBTI_POLES[c].strengthZh),
    strengthsJa: chosen.map((c) => MBTI_POLES[c].strengthJa),
    growthEn: chosen.map((c) => MBTI_POLES[c].growthEn),
    growthZh: chosen.map((c) => MBTI_POLES[c].growthZh),
    growthJa: chosen.map((c) => MBTI_POLES[c].growthJa),
    careerHints: MBTI_ROLE_MAP[scores.type] || [],
  };
}

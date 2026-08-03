// Methodological information for the three MindQuest assessments.
// Used by report pages to show what each test measures, how it is scored,
// its limitations, and the underlying references.

export interface AssessmentInfo {
  key: string;
  name: string;
  subtitle: string;
  framework: string;
  items: string;
  scoring: string;
  validity: string;
  limitations: string[];
  references: string[];
  disclaimer: string;
}

const DISCLAIMER =
  "MindQuest results are for personal development and self-reflection. They are not clinical, diagnostic, or employment-screening instruments, and should not be used to make important life decisions.";

export const BIG_FIVE_INFO: AssessmentInfo = {
  key: "big-five",
  name: "Big Five Personality",
  subtitle: "OCEAN Model",
  framework: "Big Five taxonomy (Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism)",
  items: "52 items: 50 scored (10 per dimension) plus 2 embedded attention checks, 5-point agreement scale, with reverse-scored items.",
  scoring: "Each dimension is the average of its items (1-5), displayed as a 0-100 score. Percentiles use a theoretical general-population model (normal distribution, mean 3.0, SD 0.85).",
  validity: "Based on the International Personality Item Pool (IPIP) framework and the extensive Big Five research literature; items are original adaptations. The Big Five is one of the most widely validated personality taxonomies. Self-report results reflect current self-perception and can shift with mood and context.",
  limitations: [
    "Self-report can be biased by social desirability and limited self-awareness.",
    "No local norm sample is collected yet, so percentiles reflect a theoretical general-population model rather than a validated norm group.",
    "Results describe current tendencies, not fixed traits, and are not a clinical or diagnostic instrument.",
  ],
  references: [
    "Goldberg, L. R. (1999). A broad-bandwidth, public-domain, personality inventory measuring the lower-level facets of several five-factor models.",
    "John, O. P., & Srivastava, S. (1999). The Big Five trait taxonomy: History, measurement, and theoretical perspectives.",
    "International Personality Item Pool (IPIP), ipip.ori.org.",
  ],
  disclaimer: DISCLAIMER,
};

export const MI_INFO: AssessmentInfo = {
  key: "multiple-intelligence",
  name: "Multiple Intelligences",
  subtitle: "Gardner's Theory",
  framework: "Howard Gardner's Theory of Multiple Intelligences (8 dimensions)",
  items: "40 self-report items (5 per dimension across 8 intelligence dimensions), 5-point agreement scale.",
  scoring: "Each dimension is the average of its items (1-5), displayed as a 0-100 score. Higher scores indicate stronger self-reported preferences.",
  validity: "Based on Gardner's framework (1983). This is a self-report preference inventory: it reflects which intellectual styles you enjoy and identify with, not a validated ability test. It is best used as a starting point for reflection and learning, not as a measure of general intelligence.",
  limitations: [
    "Self-report measures preferences and self-concept more than objective ability.",
    "Multiple Intelligences is a descriptive framework that is not psychometrically validated as an intelligence test.",
    "Results are directional and exploratory, not diagnostic.",
  ],
  references: [
    "Gardner, H. (1983). Frames of Mind: The Theory of Multiple Intelligences. Basic Books.",
    "Gardner, H. (1999). Intelligence Reframed: Multiple Intelligences for the 21st Century. Basic Books.",
  ],
  disclaimer: DISCLAIMER,
};

export const COGNITIVE_INFO: AssessmentInfo = {
  key: "cognitive",
  name: "Cognitive Ability Test",
  subtitle: "Reasoning + Memory + Speed",
  framework: "Matrix reasoning, working memory (digit span), and processing speed (symbol coding)",
  items: "24 timed matrix-reasoning items (45s each), a digit-span working-memory task (forward and backward), 24 timed symbol-comparison items, 20 verbal reasoning items, and 20 numerical reasoning items.",
  scoring: "Overall score is a weighted combination of the five subtests: matrix reasoning 25%, working memory 20%, processing speed 15%, verbal reasoning 20%, numerical reasoning 20%. The IQ-like scale (70-140) is a linear projection from this short screening, not a standardized IQ score.",
  validity: "Subtests are adapted from established psychometric paradigms: matrix reasoning (Raven's Progressive Matrices-style), digit span (WAIS Digit Span), and symbol coding (WAIS Coding). As a brief screening, it is useful for personal benchmarking but has lower reliability than full-length standardized tests.",
  limitations: [
    "The IQ-like estimate is a linear projection from a short screening, not a clinically standardized IQ score.",
    "The small item set limits measurement reliability.",
    "Practice effects can inflate retest scores; motivation, fatigue, and focus affect performance.",
    "Not suitable for clinical, educational, or employment decisions.",
  ],
  references: [
    "Raven, J. C. (1938). Progressive Matrices: A perceptual test of intelligence. H. K. Lewis.",
    "Wechsler, D. (2008). WAIS-IV Administration and Scoring Manual. Pearson.",
    "Conway, A. R. A., et al. (2005). Working memory span tasks: A methodological review and user's guide.",
  ],
  disclaimer: DISCLAIMER,
};

export const VALUES_INFO: AssessmentInfo = {
  key: "values",
  name: "Values & Motivation",
  subtitle: "Schwartz Value Theory",
  framework: "Schwartz's Theory of Basic Human Values (10 value types)",
  items: "40 original self-report statements (4 per value type) with a 5-point agreement scale.",
  scoring: "Each value type is the average of its items (1-5), displayed as a 0-100 score. Higher scores indicate stronger personal priority.",
  validity: "Inspired by Schwartz's theory, which links values to motivation, decision-making, and behavior across cultures. Items are original MindQuest adaptations; results reflect current priorities rather than fixed traits and are best used for self-reflection and planning.",
  limitations: [
    "Values are context-sensitive and can shift with life stage and roles.",
    "The item set is an original adaptation, not the validated Schwartz Value Survey.",
    "Results describe relative priorities, not clinical or diagnostic conclusions.",
  ],
  references: [
    "Schwartz, S. H. (1992). Universals in the content and structure of values.",
    "Schwartz, S. H. (2012). An overview of the Schwartz theory of basic values.",
  ],
  disclaimer: DISCLAIMER,
};

export const EQ_INFO: AssessmentInfo = {
  key: "eq",
  name: "Emotional & Social Competence",
  subtitle: "EQ Skill Profile",
  framework: "Emotional and social competence model (self-awareness, emotion regulation, empathy, communication, conflict resolution, collaboration)",
  items: "30 original self-report statements (5 per skill) with a 5-point agreement scale.",
  scoring: "Each skill is the average of its items (1-5), displayed as a 0-100 score. Higher scores indicate stronger current competence.",
  validity: "The framework synthesizes widely used emotional intelligence and social skills models (Goleman, Bar-On, and social-emotional learning research). Items are original MindQuest adaptations; results reflect self-perceived skills and are best used as a development starting point, not a certified EQ score.",
  limitations: [
    "Self-report measures perceived competence, which may differ from observed behavior.",
    "The item set is an original adaptation, not a commercially validated EQ instrument.",
    "Skills can improve with practice; results are not fixed traits.",
  ],
  references: [
    "Goleman, D. (1995). Emotional Intelligence: Why It Can Matter More Than IQ.",
    "Bar-On, R. (2006). The Bar-On model of emotional-social intelligence.",
  ],
  disclaimer: DISCLAIMER,
};

export const CAPABILITY_INFO: AssessmentInfo = {
  key: "capability",
  name: "Capability Profile",
  subtitle: "Body · Language · Work",
  framework: "Everyday capability model across physical fitness, language use, and work execution",
  items: "33 original self-report statements plus optional body baseline fields (height, weight, age, sleep, exercise, daily steps).",
  scoring: "Each capability is the average of its items (1-5), displayed as a 0-100 score. Body fields are reported as entered and used for context, not scored against norms.",
  validity: "The framework adapts everyday-performance constructs from physical fitness, literacy, and work-execution research. Items are original MindQuest adaptations; results reflect self-perceived capability and are best used for goal setting, not certification.",
  limitations: [
    "Self-report capability can differ from measured performance.",
    "Body fields are user-entered and are not validated against devices or clinical measurements.",
    "Results are directional and not diagnostic.",
  ],
  references: [
    "World Health Organization. Physical activity fact sheets.",
    "OECD. Adult literacy and work skills frameworks (PIAAC).",
  ],
  disclaimer: DISCLAIMER,
};

export const MBTI_INFO: AssessmentInfo = {
  key: "mbti",
  name: "MBTI Preference Indicator",
  subtitle: "Four Preference Pairs",
  framework: "Jungian preference pairs: Extraversion-Introversion, Sensing-Intuition, Thinking-Feeling, Judging-Perceiving",
  items: "64 original statements (16 per preference pair, 8 per pole) with a 5-point agreement scale.",
  scoring: "Each pole is the average of its items (1-5). The higher pole in each pair forms the four-letter type, with clarity shown as the strength of the preference.",
  validity: "MBTI is a popular self-description framework but has limited academic reliability and validity as a type classification. Results here reflect current self-reported preferences, not abilities or clinical categories. They are best used for reflection, communication style, and career exploration.",
  limitations: [
    "MBTI types are not scientifically validated personality types; people can score differently over time and contexts.",
    "The four-letter type is a simplification of continuous preferences.",
    "Results are self-report preferences, not abilities, diagnosis, or hiring recommendations.",
  ],
  references: [
    "Jung, C. G. (1921). Psychological Types.",
    "Boyle, G. J. (1995). Myers-Briggs Type Indicator (MBTI): Some psychometric limitations.",
  ],
  disclaimer: DISCLAIMER,
};

const DISCLAIMER_ZH =
  "MindQuest 的结果仅用于个人发展与自我反思，不是临床、诊断或招聘筛选用工具，不应被用来做重大人生决策。";

export const BIG_FIVE_INFO_ZH: AssessmentInfo = {
  key: "big-five",
  name: "大五人格测评",
  subtitle: "OCEAN 模型",
  framework: "大五人格分类（开放性、尽责性、外向性、宜人性、神经质/情绪稳定性）",
  items: "52 道题：50 道计分题（每个维度 10 道）+ 2 道注意力校验题，5 点同意度量表，含反向计分题。",
  scoring: "每个维度取题目平均分（1-5），换算为 0-100 分展示。百分位使用理论常模模型（正态分布，均值 3.0，标准差 0.85）。",
  validity: "基于国际人格条目库（IPIP）框架与大量大五研究文献，题目为原创改编。大五人格是心理学界验证最充分的人格分类之一。自评结果反映当前自我认知，会随情绪和情境变化。",
  limitations: [
    "自评可能受社会赞许倾向和自我认知偏差影响。",
    "尚未建立本地常模样本，百分位反映理论常模而非经过验证的常模组。",
    "结果描述当前倾向而非固定特质，不属于临床或诊断工具。",
  ],
  references: [
    "Goldberg, L. R. (1999). A broad-bandwidth, public-domain, personality inventory...",
    "John, O. P., & Srivastava, S. (1999). The Big Five trait taxonomy...",
    "International Personality Item Pool (IPIP), ipip.ori.org.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const MI_INFO_ZH: AssessmentInfo = {
  key: "multiple-intelligence",
  name: "多元智能测评",
  subtitle: "加德纳理论",
  framework: "霍华德·加德纳的多元智能理论（8 个维度）",
  items: "40 道自评题（8 个智能维度各 5 题），5 点同意度量表。",
  scoring: "每个维度取题目平均分（1-5），换算为 0-100 分展示。分数越高表示自评偏好越强。",
  validity: "基于加德纳理论（1983）。这是自评偏好清单：反映你喜欢并认同哪些思维风格，而非经过验证的能力测验。最适合作为反思与学习的起点，而不是一般智力的衡量。",
  limitations: [
    "自评更多反映偏好与自我概念，而非客观能力。",
    "多元智能是描述性框架，未作为智力测验经过心理测量学验证。",
    "结果是方向性、探索性的，不是诊断。",
  ],
  references: [
    "Gardner, H. (1983). Frames of Mind: The Theory of Multiple Intelligences. Basic Books.",
    "Gardner, H. (1999). Intelligence Reframed. Basic Books.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const COGNITIVE_INFO_ZH: AssessmentInfo = {
  key: "cognitive",
  name: "认知能力测评",
  subtitle: "推理 + 记忆 + 速度",
  framework: "矩阵推理、工作记忆（数字广度）、加工速度（符号编码）",
  items: "24 道限时矩阵推理题（每题 45 秒）、数字广度工作记忆任务（正向与倒背）、24 道限时符号比较题、20 道语言推理题、20 道数理推理题。",
  scoring: "总分按五个子测验加权：矩阵推理 25%、工作记忆 20%、加工速度 15%、语言推理 20%、数理推理 20%。类 IQ 量表（70-140）是由这个简短测验线性推算的结果，不是标准化 IQ 分数。",
  validity: "子测验改编自已建立的心理学范式：矩阵推理（瑞文渐进矩阵式）、数字广度（韦氏智力测验数字广度）、符号编码（韦氏编码）。作为简短筛查，适合个人基准追踪，但信度低于完整的标准化测验。",
  limitations: [
    "类 IQ 估计值是由简短测验线性推算的，不是临床上标准化的 IQ 分数。",
    "题目数量较少，限制了测量信度。",
    "练习效应可能抬高重测分数；动机、疲劳和专注度都会影响表现。",
    "不适用于临床、教育或就业决策。",
  ],
  references: [
    "Raven, J. C. (1938). Progressive Matrices. H. K. Lewis.",
    "Wechsler, D. (2008). WAIS-IV Manual. Pearson.",
    "Conway, A. R. A., et al. (2005). Working memory span tasks...",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const VALUES_INFO_ZH: AssessmentInfo = {
  key: "values",
  name: "价值观与动机测评",
  subtitle: "施瓦茨价值观理论",
  framework: "施瓦茨基本价值观理论（10 类价值取向）",
  items: "40 道原创自评题（每类价值 4 题），5 点同意度量表。",
  scoring: "每类价值取题目平均分（1-5），换算为 0-100 分展示。分数越高表示该价值在个人决策中的优先级越高。",
  validity: "参考施瓦茨理论，该理论将价值观与动机、决策和行为联系起来，并具有跨文化研究基础。题目为 MindQuest 原创改编，结果反映当前的价值优先级而非固定特质，适合自我反思与规划。",
  limitations: [
    "价值观会随人生阶段和角色变化而变化。",
    "本量表为原创改编，并非经过验证的施瓦茨价值观问卷。",
    "结果描述相对优先级，不构成临床或诊断结论。",
  ],
  references: [
    "Schwartz, S. H. (1992). Universals in the content and structure of values.",
    "Schwartz, S. H. (2012). An overview of the Schwartz theory of basic values.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const EQ_INFO_ZH: AssessmentInfo = {
  key: "eq",
  name: "情绪与社交能力测评",
  subtitle: "EQ 能力画像",
  framework: "情绪与社交能力模型（自我觉察、情绪调节、同理心、沟通表达、冲突处理、合作影响）",
  items: "30 道原创自评题（每项能力 5 题），5 点同意度量表。",
  scoring: "每项能力取题目平均分（1-5），换算为 0-100 分展示。分数越高表示当前能力表现越强。",
  validity: "框架综合了广泛使用的情绪智力与社会技能模型（Goleman、Bar-On 以及社会情感学习研究）。题目为 MindQuest 原创改编；结果反映自我感知的能力，适合作为发展起点，而非认证 EQ 分数。",
  limitations: [
    "自评反映的是感知能力，可能与实际行为不一致。",
    "本量表为原创改编，并非经过商业验证的 EQ 工具。",
    "能力可以通过练习提升，结果不是固定特质。",
  ],
  references: [
    "Goleman, D. (1995). Emotional Intelligence.",
    "Bar-On, R. (2006). The Bar-On model of emotional-social intelligence.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const CAPABILITY_INFO_ZH: AssessmentInfo = {
  key: "capability",
  name: "综合能力档案",
  subtitle: "身体 · 语言 · 工作",
  framework: "日常生活能力模型：体能、语言使用与工作执行",
  items: "33 道原创自评题，外加可选身体基线（身高、体重、年龄、睡眠、运动频率、每日步数）。",
  scoring: "每项能力取题目平均分（1-5），换算为 0-100 分展示。身体字段按输入值展示，仅作背景参考，不参与常模计分。",
  validity: "框架参考体能、读写能力与工作执行研究中的日常表现构念。题目为 MindQuest 原创改编；结果反映自我感知能力，适合目标设定，而非认证。",
  limitations: [
    "自评能力可能与实际测量表现不一致。",
    "身体字段由用户自行填写，未经设备或临床测量验证。",
    "结果为方向性参考，不构成诊断。",
  ],
  references: [
    "World Health Organization. Physical activity fact sheets.",
    "OECD. PIAAC literacy and work skills frameworks.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const MBTI_INFO_ZH: AssessmentInfo = {
  key: "mbti",
  name: "MBTI 偏好指标",
  subtitle: "四组偏好",
  framework: "荣格偏好理论：外向-内向、感觉-直觉、思考-情感、判断-知觉",
  items: "64 道原创陈述题（每个偏好对 16 题、每个极性 8 题），5 点同意量表。",
  scoring: "每个极性取该组题目的平均分（1-5），每组中较高的一极组成四字母类型，清晰度表示偏好的强度。",
  validity: "MBTI 是流行的自我描述工具，但作为类型分类的学术信效度有限。本结果反映当前自我报告的偏好，不代表能力或临床类别，适合用于自我反思、沟通风格与职业探索。",
  limitations: [
    "MBTI 类型不是经过科学验证的人格类型，在不同时间与场景下可能变化。",
    "四字母类型是对连续偏好的简化。",
    "结果是自我报告的偏好，不代表能力、诊断或招聘建议。",
  ],
  references: [
    "Jung, C. G. (1921). Psychological Types.",
    "Boyle, G. J. (1995). Myers-Briggs Type Indicator (MBTI): Some psychometric limitations.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const assessmentInfoZh: Record<string, AssessmentInfo> = {
  "big-five": BIG_FIVE_INFO_ZH,
  "multiple-intelligence": MI_INFO_ZH,
  cognitive: COGNITIVE_INFO_ZH,
  values: VALUES_INFO_ZH,
  eq: EQ_INFO_ZH,
  capability: CAPABILITY_INFO_ZH,
  mbti: MBTI_INFO_ZH,
};

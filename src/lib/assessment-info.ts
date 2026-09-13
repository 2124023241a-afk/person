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
  scoring: "Each value type is the average of its items (1-5), displayed as a 0-100 score. Higher scores indicate stronger personal priority. Response quality is checked for response variance and range.",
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
  scoring: "Each skill is the average of its items (1-5), displayed as a 0-100 score. Higher scores indicate stronger current competence. Response quality is checked for response variance and range.",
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
  scoring: "Each capability is the average of its items (1-5), displayed as a 0-100 score. Body fields are reported as entered and used for context, not scored against norms. Response quality is checked for response variance and range.",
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

export const RESILIENCE_INFO: AssessmentInfo = {
  key: "resilience",
  name: "Growth & Resilience Profile",
  subtitle: "Mindset · Learning · Recovery · Persistence",
  framework: "Growth mindset (Dweck), learning agility, psychological resilience, and grit/perseverance research (Duckworth)",
  items: "30 original items: 28 scored (7 per dimension) plus 2 embedded attention checks, 5-point agreement scale with reverse-scored items.",
  scoring: "Each dimension is the average of its items (1-5), displayed as a 0-100 score. Response quality is checked for attention, response variance, and contradictions between reversed items.",
  validity: "Items are original adaptations based on published constructs of growth mindset, learning agility, resilience, and grit. These are self-report measures of beliefs and coping patterns, not objective ability tests. Results reflect current self-perception and are best used as a starting point for deliberate practice.",
  limitations: [
    "Self-report answers can be influenced by mood, social desirability, and limited self-awareness.",
    "No local norm sample is collected yet, so scores use a theoretical model rather than a validated norm group.",
    "Results describe current beliefs and habits, not fixed traits, and are not a clinical or diagnostic instrument.",
  ],
  references: [
    "Dweck, C. S. (2006). Mindset: The New Psychology of Success.",
    "Duckworth, A. L., Peterson, C., Matthews, M. D., & Kelly, D. R. (2007). Grit: Perseverance and passion for long-term goals.",
    "Connor, K. M., & Davidson, J. R. T. (2003). Development of a new resilience scale.",
    "DeRue, D. S., Ashford, S. J., & Myers, C. G. (2012). Learning agility: In search of conceptual clarity and theoretical grounding.",
  ],
  disclaimer: DISCLAIMER,
};

export const LIFESTYLE_INFO: AssessmentInfo = {
  key: "lifestyle",
  name: "Energy & Lifestyle Profile",
  subtitle: "Sleep · Activity · Recovery · Load",
  framework: "Energy management and lifestyle medicine: sleep duration recommendations (National Sleep Foundation), WHO physical activity guidelines (MET-minutes), recovery science, and workload sustainability.",
  items: "15 quantitative inputs covering sleep, physical activity, sedentary time, recovery habits, stress days, work hours, and screen time.",
  scoring: "Sleep, activity, recovery, and load are each scored 0-100 against public reference standards (7-9 hours of sleep, ~600 MET-minutes per week, WHO movement guidelines, sustainable workload); the Energy Index is a weighted combination of the four.",
  validity: "Scores are benchmark-based calculations, not psychometric scales. They reflect self-reported recent behavior, so accuracy depends on honest reporting. Reference ranges follow published public-health guidance, not clinical assessment.",
  limitations: [
    "All inputs are self-reported and may differ from objectively measured behavior.",
    "Reference ranges are population-level guidelines, not individual medical advice.",
    "A single snapshot does not capture seasonal, illness, or life-phase variation.",
  ],
  references: [
    "Bull, F. C., et al. (2020). World Health Organization 2020 guidelines on physical activity and sedentary behaviour.",
    "Hirshkowitz, M., et al. (2015). National Sleep Foundation's sleep time duration recommendations.",
    "Tremblay, M. S., et al. (2017). Sedentary Behavior Research Network definition and guidance.",
  ],
  disclaimer: DISCLAIMER,
};

export const FINANCIAL_INFO: AssessmentInfo = {
  key: "financial",
  name: "Financial Health Profile",
  subtitle: "Buffer · Cashflow · Protection · Progress",
  framework: "Financial-health benchmarks for emergency reserves, cashflow sustainability, protection coverage, and long-term wealth-building behavior",
  items: "12 quantitative inputs covering emergency savings, savings rate, debt-to-income, monthly surplus, income stability, budgeting, insurance, contingency planning, financial stress, diversification, long-term planning, and retirement planning.",
  scoring: "Each dimension is scored 0-100 against common financial-health reference ranges (for example 3-6 months of emergency savings, a 20% savings rate, and a debt-to-income ratio below 50%). The Financial Health Index is a weighted combination of the four dimensions. Response quality is checked for response variance and range.",
  validity: "Scores are benchmark-based calculations using widely recommended personal-finance guidelines, not psychometric scales. They reflect self-reported recent behavior, so accuracy depends on honest reporting. Results are educational and directional, not financial, legal, or investment advice.",
  limitations: [
    "All inputs are self-reported and may differ from bank statements or actual spending.",
    "Reference ranges are general guidelines, not personal financial advice.",
    "A single snapshot does not capture income shocks, family context, or local cost of living.",
  ],
  references: [
    "Consumer Financial Protection Bureau. Your Money, Your Goals: Financial empowerment toolkit.",
    "Fernandez-Lopez, S., et al. (2015). A framework for financial health.",
    "OECD/INFE. International survey of adult financial literacy competencies.",
  ],
  disclaimer: DISCLAIMER,
};

export const DECISION_INFO: AssessmentInfo = {
  key: "decision",
  name: "Decision Calibration & Time Preference",
  subtitle: "Judgment · Calibration · Patience",
  framework: "Probability calibration research and temporal (delay) discounting models",
  items: "8 general-knowledge questions with 50-100% confidence ratings, plus 7 time-preference choice pairs.",
  scoring: "Accuracy is the percentage of correct answers; calibration uses Brier-score scaling; overconfidence = average confidence minus accuracy; time preference is the share of delayed (patient) choices. Response quality is checked for uniform option selection.",
  validity: "Calibration tasks measure how well confidence matches actual accuracy, a key predictor of realistic estimates and decision quality. Delay discounting captures preference for immediate vs delayed reward and has been linked to planning and long-term goal persistence. Scores are a snapshot, not a clinical assessment.",
  limitations: [
    "General-knowledge items are a proxy for judgment style, not a test of domain expertise.",
    "Confidence and time preferences vary with mood, context, and question content.",
    "Results are directional and educational, not diagnostic.",
  ],
  references: [
    "Lichtenstein, S., Fischhoff, B., & Phillips, L. D. (1982). Calibration of probabilities: The state of the art to 1980.",
    "Brier, G. W. (1950). Verification of forecasts expressed in terms of probability.",
    "Frederick, S., Loewenstein, G., & O'Donoghue, T. (2002). Time discounting and time preference: A critical review.",
  ],
  disclaimer: DISCLAIMER,
};

export const CRITICAL_THINKING_INFO: AssessmentInfo = {
  key: "critical-thinking",
  name: "Critical Thinking Assessment",
  subtitle: "Assumptions · Deductions · Inferences · Arguments",
  framework: "Watson-Glaser-style reasoning tasks across assumptions, deductions, inferences, and argument evaluation",
  items: "12 original items: 3 per subtest, presented as short workplace scenarios with two or three response options.",
  scoring: "Each subtest is the percentage of correct answers; the overall score is the percentage correct across all 12 items. Scores are a reasoning snapshot, not an IQ estimate.",
  validity: "Critical thinking tasks of this type are widely used in higher education and professional selection to estimate analytical reasoning under time pressure. The items are original adaptations of the Watson-Glaser format; they measure one performance sample and can improve with practice.",
  limitations: [
    "A single short form is a rough snapshot, not a validated selection instrument.",
    "Performance is affected by focus, reading speed, and familiarity with English or Chinese wording.",
    "Results are educational and directional, not a diagnostic or employment-screening result.",
  ],
  references: [
    "Watson, G., & Glaser, E. M. (1980). Watson-Glaser Critical Thinking Appraisal manual.",
    "Ennis, R. H. (1989). Critical thinking and subject specificity: Clarification and needed research.",
  ],
  disclaimer: DISCLAIMER,
};

export const DISC_INFO: AssessmentInfo = {
  key: "disc",
  name: "Workplace Behavior Style",
  subtitle: "DISC-inspired · D · I · S · C",
  framework: "DISC behavioral style concepts (Dominance, Influence, Steadiness, Conscientiousness), adapted with original items",
  items: "24 forced-choice pairs, evenly balanced across the six style pairings.",
  scoring: "Each style is the share of choices for that style across 12 possible points, shown as 0-100. The dominant style is the highest score; balance reflects the gap between the top two styles.",
  validity: "DISC-style models are widely used in onboarding and team communication to describe observable work preferences. The items are original adaptations; results describe preferred behavior style, not personality pathology or job performance.",
  limitations: [
    "Forced-choice preferences can shift across contexts and over time.",
    "Style labels are useful for communication, not for hiring decisions or clinical use.",
    "Results are educational and directional, not diagnostic.",
  ],
  references: [
    "Marston, W. M. (1928). Emotions of Normal People.",
    "Sugerman, J., Scullard, M., & Wilhelm, E. (2011). The 8 Dimensions of Leadership: DISC Strategies for Becoming a Better Leader.",
  ],
  disclaimer: DISCLAIMER,
};

export const SJT_INFO: AssessmentInfo = {
  key: "sjt",
  name: "Workplace Situational Judgment",
  subtitle: "How you choose to act in real work situations",
  framework: "Situational judgment testing (SJT) used in workplace selection and development",
  items: "6 work scenarios across communication, conflict, execution, collaboration, customer handling, and delegation, each with four response options.",
  scoring: "Each scenario has a best-answer key based on expert consensus for effective workplace behavior. Overall score is the percentage of best answers; domain scores show where choices are strongest. Response quality is checked for uniform option selection.",
  validity: "SJTs are designed to assess job-relevant judgment more concretely than typical self-report scales because they ask what you would actually do in a concrete situation. Scores reflect current decision tendencies, not fixed traits or knowledge. They are educational and developmental, not a hiring verdict.",
  limitations: [
    "Best answers are consensus-based for typical work contexts; other responses can still be effective in specific organizations.",
    "Scenarios are short and cannot capture full organizational context.",
    "Results are directional and not a clinical or employment-screening instrument.",
  ],
  references: [
    "Weekley, J. A., & Ployhart, R. E. (2006). Situational Judgment Tests: Theory, Measurement, and Application.",
    "Christian, M. S., Edwards, B. D., & Bradley, J. C. (2010). Situational judgment tests: Constructs assessed and a meta-analysis of their criterion-related validities.",
  ],
  disclaimer: DISCLAIMER,
};

export const WELLBEING_INFO: AssessmentInfo = {
  key: "wellbeing",
  name: "Stress & Wellbeing Profile",
  subtitle: "Stress · Satisfaction · Meaning · Emotion",
  framework: "Perceived Stress Scale (PSS) style items, Satisfaction With Life Scale (SWLS) style items, presence-of-meaning items, and positive/negative affect items",
  items: "30 adapted items: 10 stress, 5 life satisfaction, 5 meaning, 10 emotional affect.",
  scoring: "Each dimension is scored 0-100 with raw scores kept for reference. The Wellbeing Index is a weighted combination of stress, satisfaction, meaning, and emotional balance.",
  validity: "Items are original adaptations based on published scales with broad research support. Scores reflect recent self-perception; reference ranges are population-level guides, not clinical thresholds.",
  limitations: [
    "Self-report answers can vary with mood and recent events.",
    "Adapted items may differ from the original validated instruments.",
    "Reference ranges are directional, not diagnostic.",
  ],
  references: [
    "Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress.",
    "Diener, E., Emmons, R. A., Larsen, R. J., & Griffin, S. (1985). The Satisfaction With Life Scale.",
    "Steger, M. F., Frazier, P., Oishi, S., & Kaler, M. (2006). The Meaning in Life Questionnaire.",
    "Watson, D., Clark, L. A., & Tellegen, A. (1988). Development and validation of brief measures of positive and negative affect.",
  ],
  disclaimer: DISCLAIMER,
};

export const INTERPERSONAL_INFO: AssessmentInfo = {
  key: "interpersonal",
  name: "Interpersonal & Collaboration Profile",
  subtitle: "Empathy · Conflict style · Team fit",
  framework: "Empathy dimensions (perspective taking, empathic concern, personal distress, fantasy) and conflict-handling modes (competing, collaborating, compromising, avoiding, accommodating)",
  items: "22 adapted items: 12 empathy and 10 conflict-style statements, 5-point agreement scale with reverse-scored items.",
  scoring: "Each empathy dimension and conflict style is the average of its items, shown as a 0-100 score. The dominant conflict style is the highest style score; style balance is the gap between the top two styles.",
  validity: "Items are original adaptations based on the interpersonal reactivity and conflict-mode literature. Empathy is multi-dimensional and situational; conflict styles are not good or bad but differ in fit. Scores are directional self-report, not a clinical or hiring verdict.",
  limitations: [
    "Self-report empathy can differ from observable behavior.",
    "Conflict style depends heavily on context and relationship power.",
    "Results are exploratory and educational, not diagnostic.",
  ],
  references: [
    "Davis, M. H. (1983). Measuring individual differences in empathy: Evidence for a multidimensional approach.",
    "Thomas, K. W., & Kilmann, R. H. (1974). Thomas-Kilmann Conflict Mode Instrument.",
  ],
  disclaimer: DISCLAIMER,
};

export const RISK_INFO: AssessmentInfo = {
  key: "risk",
  name: "Multi-Domain Risk Attitude",
  subtitle: "Financial · Health · Recreation · Social · Ethics",
  framework: "Domain-specific risk-taking (DOSPERT-style) model: risk attitudes are measured separately across life domains",
  items: "20 adapted likelihood items, 5 per domain across financial, health & safety, recreational, social, and ethical risk.",
  scoring: "Each domain is the average likelihood of engaging, shown as a 0-100 score. Overall risk attitude is the average of the five domains. Response quality is checked for response variance and range.",
  validity: "Separating domains matters: people can be cautious with money but adventurous socially. Scores are self-report likelihoods, not observed behavior, and are directional for self-awareness.",
  limitations: [
    "Likelihood ratings are hypothetical and may differ from real choices.",
    "Context, wealth, and culture strongly influence risk-taking.",
    "Results are exploratory, not a clinical or investment recommendation.",
  ],
  references: [
    "Weber, E. U., Blais, A.-R., & Betz, N. E. (2002). A domain-specific risk-attitude scale.",
  ],
  disclaimer: DISCLAIMER,
};

export const COGNITIVE_LAB_INFO: AssessmentInfo = {
  key: "cognitive-lab",
  name: "Cognitive Lab",
  subtitle: "Stroop · SART · Abstract reasoning",
  framework: "Executive control (Stroop), sustained attention (SART-style go/no-go), and abstract sequence reasoning",
  items: "12 Stroop trials, 24 SART trials, and 6 abstract reasoning items with response-time capture.",
  scoring: "Stroop score combines accuracy and speed; SART score penalizes commission and omission errors; reasoning score combines accuracy and time. The overall score weights these three tasks.",
  validity: "These are objective performance tasks, not self-report. Results are affected by fatigue, practice, and attention, so they are best used as a within-person baseline for repeated assessment.",
  limitations: [
    "A short lab session is a screening snapshot, not a clinical neuropsychological test.",
    "Reaction times can vary with device and environment.",
    "Results are directional and educational.",
  ],
  references: [
    "Stroop, J. R. (1935). Studies of interference in serial verbal reactions.",
    "Robertson, I. H., et al. (1997). Oops! Performance correlates of everyday attentional failures in traumatic brain injured and normal subjects.",
  ],
  disclaimer: DISCLAIMER,
};

export const CHRONOTYPE_INFO: AssessmentInfo = {
  key: "chronotype",
  name: "Chronotype Profile",
  subtitle: "Morning · Intermediate · Evening",
  framework: "Circadian preference continuum based on morningness-eveningness research (MEQ-style items)",
  items: "12 self-report statements rated on a 5-point agreement scale; higher scores indicate stronger morning preference.",
  scoring: "Reverse-scored evening items produce a total of 12-60; morning >= 48, intermediate 34-47, evening < 34. This is a fun self-knowledge snapshot, not a clinical sleep diagnosis.",
  validity: "Inspired by morningness-eveningness questionnaires such as the Morningness-Eveningness Questionnaire (MEQ). Items are original MindQuest adaptations; results reflect current sleep habits and preferences and can shift with schedule and life stage.",
  limitations: [
    "Self-reported sleep preferences can differ from objectively measured chronotype.",
    "Work schedules, sleep environment, and life stage change results.",
    "Not a clinical sleep or chronobiology assessment.",
  ],
  references: [
    "Horne, J. A., & Östberg, O. (1976). A self-assessment questionnaire to determine morningness-eveningness in human circadian rhythms.",
  ],
  disclaimer: DISCLAIMER,
};

export const BRAIN_DOMINANCE_INFO: AssessmentInfo = {
  key: "brain-dominance",
  name: "Brain Dominance Style",
  subtitle: "Left · Right · Balanced",
  framework: "Popular left/right hemisphere preference model applied to everyday thinking styles",
  items: "12 statements rated on a 5-point agreement scale, with half describing left-style and half right-style preferences.",
  scoring: "Right-style average is converted to 0-100; left score = 100 - right score. Right >= 68, left <= 52, otherwise balanced.",
  validity: "This is a playful self-description tool inspired by popular hemisphere-preference quizzes. Brain functions are distributed across both hemispheres, so treat it as a conversation starter, not a neuroscience claim.",
  limitations: [
    "Hemisphere dominance is a popular simplification, not a validated neuroscientific type.",
    "Self-report preferences can change with context.",
    "Entertainment and reflection only, not diagnostic.",
  ],
  references: [
    "Nielsen, J. A., et al. (2013). An evaluation of the left-brain vs. right-brain hypothesis with resting state functional connectivity magnetic resonance imaging.",
  ],
  disclaimer: DISCLAIMER,
};

export const LEARNING_STYLE_INFO: AssessmentInfo = {
  key: "learning-style",
  name: "Sensory Learning Style",
  subtitle: "Visual · Auditory · Kinesthetic",
  framework: "VAK sensory preference model (visual, auditory, kinesthetic)",
  items: "12 statements, 4 per sensory channel, rated on a 5-point agreement scale.",
  scoring: "Each channel is averaged to 0-100; the highest channel is your style, and near-ties yield a mixed style.",
  validity: "Based on the popular VAK learning-style model. It describes which sensory formats feel most natural, not how capable you are. Evidence for learning-style matching is mixed, so use it to broaden your study toolbox, not to restrict it.",
  limitations: [
    "Learning styles are a preference model with mixed research support.",
    "Channel preferences vary by task and content.",
    "Not a cognitive ability or diagnostic measure.",
  ],
  references: [
    "Fleming, N. D., & Mills, C. (1992). Not another inventory, rather a catalyst for reflection.",
  ],
  disclaimer: DISCLAIMER,
};

export const CHARACTER_STRENGTHS_INFO: AssessmentInfo = {
  key: "character-strengths",
  name: "Character Strengths",
  subtitle: "VIA-inspired 24 Strengths",
  framework: "VIA Classification of Character Strengths (24 strengths across wisdom, courage, humanity, justice, temperance, and transcendence)",
  items: "50 original self-report statements: 2 per strength across 24 strengths, plus 2 embedded attention checks, rated on a 5-point agreement scale.",
  scoring: "Each strength is the average of its two items, converted to 0-100. The report highlights your top signature strengths and lower-scoring growth areas for deliberate practice.",
  validity: "Inspired by the VIA classification and the broader positive-psychology research on character strengths. Items are original MindQuest adaptations, not the commercial VIA Inventory; results reflect current self-perception and are best used for reflection and goal setting, not hiring or diagnosis.",
  limitations: [
    "Self-report strengths can be influenced by social desirability and self-awareness.",
    "The 2-item scales are brief screens, not the full validated VIA inventory.",
    "Strengths are developable; results describe current tendencies, not fixed traits.",
  ],
  references: [
    "Peterson, C., & Seligman, M. E. P. (2004). Character Strengths and Virtues: A Handbook and Classification.",
    "Niemiec, R. M. (2018). Character Strengths Interventions: A Field Guide for Practitioners.",
  ],
  disclaimer: DISCLAIMER,
};

export const N_BACK_INFO: AssessmentInfo = {
  key: "n-back",
  name: "Working Memory N-Back",
  subtitle: "2-Back Objective Task",
  framework: "N-back working-memory updating paradigm (Kirchner, 1958; Jaeggi et al., 2008)",
  items: "3 practice trials plus 24 scored trials: a letter is shown one at a time, and the participant decides whether it matches the letter two positions back.",
  scoring: "Score combines accuracy, signal-detection d-prime, and average response time. Higher scores indicate more efficient working-memory updating.",
  validity: "N-back is a widely used experimental paradigm for working memory and executive updating. This is a brief screening version; results are performance-based estimates, not a clinical cognitive assessment.",
  limitations: [
    "Short task length limits reliability.",
    "Performance is influenced by attention, fatigue, and strategy.",
    "Not suitable for clinical or formal employment decisions on its own.",
  ],
  references: [
    "Kirchner, W. K. (1958). Age differences in short-term retention of rapidly changing information.",
    "Jaeggi, S. M., Buschkuehl, M., Jonides, J., & Perrig, W. J. (2008). Improving fluid intelligence with training on working memory.",
  ],
  disclaimer: DISCLAIMER,
};

export const PROCESSING_SPEED_INFO: AssessmentInfo = {
  key: "processing-speed",
  name: "Processing Speed & Consistency",
  subtitle: "Perceptual Speed · Response Stability",
  framework: "Perceptual speed and response-consistency paradigms from cognitive-speed research, including digit/symbol cancellation and reaction-time variability methods",
  items: "3 practice trials plus 24 scored trials: a target symbol is shown first, then six symbols appear and the participant decides as fast as possible whether the target is present. Response time is captured for every trial.",
  scoring: "Score combines accuracy (50%), a speed score based on average response time (30%), and consistency based on within-task response-time variability (20%).",
  validity: "Processing speed and intra-individual response-time variability are established cognitive performance constructs. This is a brief screening task; results reflect one session and can be affected by fatigue, attention, strategy, and device.",
  limitations: [
    "Short task length limits reliability.",
    "Device, network, and practice effects influence reaction-time measurements.",
    "Not suitable for clinical or formal employment decisions on its own.",
  ],
  references: [
    "Jensen, A. R. (2006). Clocking the Mind: Mental Chronometry and Individual Differences.",
    "MacDonald, S. W. S., Nyberg, L., & Bäckman, L. (2006). Intra-individual variability in behavior: Links to brain structure, cognition, and aging.",
  ],
  disclaimer: DISCLAIMER,
};

export const TASK_SWITCHING_INFO: AssessmentInfo = {
  key: "task-switching",
  name: "Task Switching",
  subtitle: "Cognitive Flexibility · Switch Cost",
  framework: "Cued task-switching paradigms (Monsell, 2003; Rogers & Monsell, 1995) that measure the cost of switching between two judgment rules",
  items: "3 practice trials plus 40 scored trials alternating between color-coded parity (odd/even) and magnitude (below/above 5) judgments on single digits, with response time captured for every trial.",
  scoring: "Score combines accuracy (60%), a speed score based on average response time (20%), and switching efficiency based on switch cost (20%). Lower switch cost means more flexible rule shifting.",
  validity: "Task switching is a core measure of cognitive flexibility and executive control. This brief version estimates how efficiently you shift between rules; practice, fatigue, and strategy influence results.",
  limitations: [
    "Switch cost is a noisy estimate from a short task.",
    "Performance depends on attention, reading speed, and strategy.",
    "Not suitable for clinical or formal employment decisions on its own.",
  ],
  references: [
    "Rogers, R. D., & Monsell, S. (1995). Costs of a predictable switch between simple cognitive tasks.",
    "Monsell, S. (2003). Task switching.",
  ],
  disclaimer: DISCLAIMER,
};

export const JUNGIAN_INFO: AssessmentInfo = {
  key: "jungian",
  name: "Jungian Cognitive Functions",
  subtitle: "Eight functions · dominant and blind spot",
  framework: "Jung's model of eight cognitive functions (Ni, Ne, Si, Se, Ti, Te, Fi, Fe) and the introverted/extraverted and perceiving/judging attitude axes",
  items: "40 original self-report items, 5 per function, on a 5-point agreement scale.",
  scoring: "Each function is the average of its items mapped to 0-100. The dominant, auxiliary, and blind-spot functions come from ranking the eight scores; attitude scores average the introverted/extraverted and perceiving/judging groups.",
  validity: "Inspired by Jung's Psychological Types and modern cognitive-function frameworks (including Beebe's model). This is an original self-report adaptation for reflection; scores describe current preferences and habits, not clinical categories or a certified type instrument.",
  limitations: [
    "Self-report can be shaped by current mood, context, and self-concept.",
    "The item set is an original adaptation, not a validated commercial type inventory.",
    "Cognitive-function labels are maps, not fixed identities.",
  ],
  references: [
    "Jung, C. G. (1921). Psychological Types.",
    "Beebe, J. (2006). Evolving the eight-function model.",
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

export const RESILIENCE_INFO_ZH: AssessmentInfo = {
  key: "resilience",
  name: "成长韧性档案",
  subtitle: "心态 · 学习 · 恢复 · 坚持",
  framework: "成长心态（Dweck）、学习敏捷、心理韧性与坚毅研究（Duckworth）",
  items: "30 道原创自评题（每项维度 7 题）加 2 道注意力校验，5 点同意度量表，含反向计分题。",
  scoring: "每项维度取题目平均分（1-5），换算为 0-100 分展示。系统会校验注意力题、回答方差与反向题一致性。",
  validity: "题目基于成长心态、学习敏捷、心理韧性与坚毅的公开研究构念进行原创改编。它们衡量的是当前信念与应对习惯，而非客观能力测试；结果反映当下自我认知，最适合作为刻意练习的起点。",
  limitations: [
    "自评回答可能受情绪、社会赞许倾向与自我认知深度影响。",
    "尚未建立本地常模，分数采用理论模型而非经过验证的常模群体。",
    "结果描述当前信念与习惯，不是固定特质，也不构成临床或诊断结论。",
  ],
  references: [
    "Dweck, C. S. (2006). Mindset: The New Psychology of Success.",
    "Duckworth, A. L., Peterson, C., Matthews, M. D., & Kelly, D. R. (2007). Grit: Perseverance and passion for long-term goals.",
    "Connor, K. M., & Davidson, J. R. T. (2003). Development of a new resilience scale.",
    "DeRue, D. S., Ashford, S. J., & Myers, C. G. (2012). Learning agility: In search of conceptual clarity and theoretical grounding.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const LIFESTYLE_INFO_ZH: AssessmentInfo = {
  key: "lifestyle",
  name: "精力与生活方式档案",
  subtitle: "睡眠 · 活动 · 恢复 · 负荷",
  framework: "精力管理与生活方式医学：睡眠时长建议（国家睡眠基金会）、WHO 身体活动指南（MET 分钟）、恢复科学与可持续负荷。",
  items: "15 项量化输入，覆盖睡眠、身体活动、久坐时间、恢复习惯、压力天数、工作时长与屏幕时间。",
  scoring: "睡眠、活动、恢复与负荷分别按公开参考标准计为 0-100 分（睡眠 7-9 小时、每周约 600 MET 分钟、WHO 活动指南、可持续负荷）；精力指数为四项加权综合。",
  validity: "分数是基于参考标准的计算，而非心理测量量表。它们反映最近的自报行为，准确性取决于如实填写；参考区间遵循公开公共卫生指南，不构成临床评估。",
  limitations: [
    "所有输入均为自报，可能与客观测量的行为不同。",
    "参考区间是人群层面的指南，不是个体医疗建议。",
    "单次快照无法反映季节、疾病或人生阶段的变化。",
  ],
  references: [
    "Bull, F. C., et al. (2020). World Health Organization 2020 guidelines on physical activity and sedentary behaviour.",
    "Hirshkowitz, M., et al. (2015). National Sleep Foundation's sleep time duration recommendations.",
    "Tremblay, M. S., et al. (2017). Sedentary Behavior Research Network definition and guidance.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const FINANCIAL_INFO_ZH: AssessmentInfo = {
  key: "financial",
  name: "财务健康画像",
  subtitle: "应急缓冲 · 现金流 · 保障 · 长期积累",
  framework: "财务健康基准：应急储备、现金流可持续性、保障覆盖与长期财富积累行为",
  items: "12 项定量输入，覆盖应急储蓄、储蓄率、负债收入比、每月结余、收入稳定性、记账习惯、保险覆盖、应急计划、财务压力、投资分散、长期规划与养老规划。",
  scoring: "每个维度按常见财务健康参考值计为 0-100 分（例如 3-6 个月应急储蓄、20% 储蓄率、负债收入比低于 50%）。财务健康指数为四个维度的加权组合。系统会检查作答方差与范围，提示可能的随意作答。",
  validity: "分数是基于常见个人理财建议的基准计算，而非心理量表。它们反映最近的真实行为，准确性取决于如实填写；结果用于教育与自我反思，不构成财务、法律或投资建议。",
  limitations: [
    "所有输入均为自报，可能与银行流水或实际支出不同。",
    "参考范围是一般性指导，不是个人财务建议。",
    "单次快照无法反映收入冲击、家庭情况或当地生活成本。",
  ],
  references: [
    "Consumer Financial Protection Bureau. Your Money, Your Goals: Financial empowerment toolkit.",
    "Fernandez-Lopez, S., et al. (2015). A framework for financial health.",
    "OECD/INFE. International survey of adult financial literacy competencies.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const DECISION_INFO_ZH: AssessmentInfo = {
  key: "decision",
  name: "决策校准与时间偏好",
  subtitle: "判断 · 校准 · 耐心",
  framework: "概率校准研究与时间折扣（延迟贴现）模型",
  items: "8 道常识题附带 50-100% 自信度评分，另加 7 组时间偏好选择。",
  scoring: "准确率 = 答对比例；校准度基于 Brier 分数换算；过度自信 = 平均自信度 − 准确率；时间偏好 = 选择延迟回报的比例。",
  validity: "校准任务衡量自信度与真实准确率是否匹配，是预估质量与决策质量的重要预测因素。延迟折扣反映对即时回报与长期回报的偏好，与规划和长期目标坚持有关。分数为一次快照，不构成临床评估。",
  limitations: [
    "常识题只是判断风格的代理，不是领域专业能力测试。",
    "自信度和时间偏好会随情绪、情境和题目内容变化。",
    "结果用于自我反思与学习，不具诊断意义。",
  ],
  references: [
    "Lichtenstein, S., Fischhoff, B., & Phillips, L. D. (1982). Calibration of probabilities: The state of the art to 1980.",
    "Brier, G. W. (1950). Verification of forecasts expressed in terms of probability.",
    "Frederick, S., Loewenstein, G., & O'Donoghue, T. (2002). Time discounting and time preference: A critical review.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const SJT_INFO_ZH: AssessmentInfo = {
  key: "sjt",
  name: "工作情境判断",
  subtitle: "在真实工作情境中你会怎么做",
  framework: "情境判断测验（SJT），广泛用于职场选拔与发展",
  items: "6 个工作场景，覆盖沟通表达、冲突处理、执行推进、团队协作、客户应对与授权分工，每题 4 个选项。",
  scoring: "每题依据专家共识设定最佳答案，总分 = 最佳答案比例；分领域得分显示你在哪些情境下选择更有效。",
  validity: "SJT 让受测者选择“实际会怎么做”，比普通自评量表更贴近真实工作判断。分数反映当前决策倾向，不是固定特质或知识水平，用于成长参考而非招聘裁决。",
  limitations: [
    "最佳答案基于典型工作情境的专家共识，特定组织可能有更优做法。",
    "情境经过压缩，无法还原完整组织背景。",
    "结果是方向性参考，不构成临床或雇佣筛选工具。",
  ],
  references: [
    "Weekley, J. A., & Ployhart, R. E. (2006). Situational Judgment Tests: Theory, Measurement, and Application.",
    "Christian, M. S., Edwards, B. D., & Bradley, J. C. (2010). Situational judgment tests: Constructs assessed and a meta-analysis of their criterion-related validities.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const WELLBEING_INFO_ZH: AssessmentInfo = {
  key: "wellbeing",
  name: "压力与生活质量档案",
  subtitle: "压力 · 满意 · 意义 · 情绪",
  framework: "感知压力量表（PSS）、生活满意度量表（SWLS）、意义感量表与正负情绪量表风格的改编条目",
  items: "30 道改编条目：压力 10、生活满意度 5、意义感 5、情绪 10。",
  scoring: "每项维度计 0-100 分并保留原始分；生活质量指数为压力、满意度、意义感与情绪平衡的加权综合。",
  validity: "条目基于有广泛研究支持的公开量表进行原创改编。分数反映近期自我感受；参考区间是人群层面的指南，不是临床阈值。",
  limitations: [
    "自评结果会随情绪和近期事件变化。",
    "改编条目可能与原始验证量表存在差异。",
    "参考区间用于方向性反思，不具诊断意义。",
  ],
  references: [
    "Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress.",
    "Diener, E., Emmons, R. A., Larsen, R. J., & Griffin, S. (1985). The Satisfaction With Life Scale.",
    "Steger, M. F., Frazier, P., Oishi, S., & Kaler, M. (2006). The Meaning in Life Questionnaire.",
    "Watson, D., Clark, L. A., & Tellegen, A. (1988). Development and validation of brief measures of positive and negative affect.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const INTERPERSONAL_INFO_ZH: AssessmentInfo = {
  key: "interpersonal",
  name: "人际与协作档案",
  subtitle: "共情 · 冲突风格 · 团队适配",
  framework: "共情四维（观点采择、共情关心、个人困扰、想象卷入）与五种冲突处理模式（竞争、协作、折中、回避、迁就）",
  items: "22 道改编条目：共情 12、冲突风格 10，5 点同意度量表，含反向计分。",
  scoring: "每个共情维度与冲突风格取条目平均分，换算为 0-100；主导冲突风格为最高风格分，风格平衡度 = 前两名的差距。",
  validity: "条目基于共情与人际冲突模式文献进行原创改编。共情是多维且情境化的；冲突风格没有好坏，只有适配度。分数为方向性自评，不构成临床或招聘结论。",
  limitations: [
    "自评共情可能与实际行为不同。",
    "冲突风格高度依赖情境与关系中的权力结构。",
    "结果用于探索与学习，不具诊断意义。",
  ],
  references: [
    "Davis, M. H. (1983). Measuring individual differences in empathy: Evidence for a multidimensional approach.",
    "Thomas, K. W., & Kilmann, R. H. (1974). Thomas-Kilmann Conflict Mode Instrument.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const RISK_INFO_ZH: AssessmentInfo = {
  key: "risk",
  name: "多领域风险态度",
  subtitle: "财务 · 健康 · 休闲 · 社交 · 道德",
  framework: "分领域风险态度模型（DOSPERT 风格）：风险偏好按生活领域分别测量",
  items: "20 道改编可能性题，覆盖财务、健康与安全、休闲冒险、社交、道德五个领域，每领域 5 题。",
  scoring: "每个领域取参与可能性平均分，换算为 0-100；总体风险态度为五个领域的平均值。",
  validity: "分领域测量很重要：有人财务保守但社交大胆。分数是自报可能性，不是实际行为，用于自我认识的方向性参考。",
  limitations: [
    "可能性评估是假设情境，可能与真实选择不同。",
    "财富、文化与环境会显著影响风险偏好。",
    "结果是探索性的，不构成临床或投资建议。",
  ],
  references: [
    "Weber, E. U., Blais, A.-R., & Betz, N. E. (2002). A domain-specific risk-attitude scale.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const COGNITIVE_LAB_INFO_ZH: AssessmentInfo = {
  key: "cognitive-lab",
  name: "认知实验室",
  subtitle: "Stroop · SART · 抽象推理",
  framework: "执行控制（Stroop）、持续注意（SART 式 go/no-go）与抽象序列推理",
  items: "12 次 Stroop 试次、24 次 SART 试次、6 道抽象推理题，并记录反应时间。",
  scoring: "Stroop 分数综合准确率与速度；SART 对漏报与误报扣分；推理分数综合准确率与用时；总分对三项任务加权。",
  validity: "这些是客观表现任务，而非自评。结果受疲劳、练习与注意力影响，最适合作为重复测量的个人基线。",
  limitations: [
    "短时实验室测查是筛查快照，不是临床神经心理测试。",
    "反应时间会随设备和环境变化。",
    "结果用于方向性参考与学习。",
  ],
  references: [
    "Stroop, J. R. (1935). Studies of interference in serial verbal reactions.",
    "Robertson, I. H., et al. (1997). Oops! Performance correlates of everyday attentional failures.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const CHRONOTYPE_INFO_ZH: AssessmentInfo = {
  key: "chronotype",
  name: "昼夜节律类型",
  subtitle: "清晨型 · 中间型 · 夜晚型",
  framework: "基于晨型-夜型研究的昼夜节律偏好连续体（MEQ 风格条目）",
  items: "12 道自评题，5 点同意度量表；分数越高表示清晨偏好越强。",
  scoring: "夜晚型条目反向计分，总分 12-60；清晨型 >= 48，中间型 34-47，夜晚型 < 34。这是一个有趣的自知快照，不是临床睡眠诊断。",
  validity: "受晨型-夜型问卷（如 MEQ）启发。题目为 MindQuest 原创改编；结果反映当前睡眠习惯与偏好，会随作息和人生阶段变化。",
  limitations: [
    "自报睡眠偏好可能与客观测量的昼夜节律不同。",
    "工作作息、睡眠环境和人生阶段会改变结果。",
    "不是临床睡眠或时间生物学评估。",
  ],
  references: [
    "Horne, J. A., & Östberg, O. (1976). A self-assessment questionnaire to determine morningness-eveningness in human circadian rhythms.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const BRAIN_DOMINANCE_INFO_ZH: AssessmentInfo = {
  key: "brain-dominance",
  name: "左右脑优势风格",
  subtitle: "左脑 · 右脑 · 均衡",
  framework: "流行的左右半球偏好模型，应用于日常思维风格",
  items: "12 道自评题，5 点同意度量表；其中一半描述左脑风格偏好，一半描述右脑风格偏好。",
  scoring: "右脑风格平均分换算为 0-100；左脑分数 = 100 - 右脑分数。右脑 >= 68 为右脑型，左脑 <= 52 为左脑型，其余为均衡型。",
  validity: "这是一个受流行左右脑偏好测试启发的趣味自我描述工具。大脑功能分布在两个半球，请把它当作聊天话题，而不是神经科学结论。",
  limitations: [
    "左右脑优势是流行简化说法，不是经过验证的神经科学类型。",
    "自评偏好会随情境变化。",
    "仅用于娱乐与反思，不具备诊断意义。",
  ],
  references: [
    "Nielsen, J. A., et al. (2013). An evaluation of the left-brain vs. right-brain hypothesis with resting state functional connectivity magnetic resonance imaging.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const LEARNING_STYLE_INFO_ZH: AssessmentInfo = {
  key: "learning-style",
  name: "感官学习风格",
  subtitle: "视觉 · 听觉 · 动觉",
  framework: "VAK 感官偏好模型（视觉、听觉、动觉）",
  items: "12 道题，每个感官通道 4 题，5 点同意度量表。",
  scoring: "每个通道取平均分换算为 0-100；最高通道即你的主要风格，两个通道接近时给出混合型。",
  validity: "基于流行的 VAK 学习风格模型。它描述哪种感官形式对你最自然，而不是你的能力高低。学习风格匹配的证据尚有争议，请用它拓宽学习工具箱，而不是限制自己。",
  limitations: [
    "学习风格是偏好模型，研究支持程度不一。",
    "通道偏好会随任务和内容变化。",
    "不是认知能力或诊断测量。",
  ],
  references: [
    "Fleming, N. D., & Mills, C. (1992). Not another inventory, rather a catalyst for reflection.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const CHARACTER_STRENGTHS_INFO_ZH: AssessmentInfo = {
  key: "character-strengths",
  name: "品格优势测评",
  subtitle: "VIA 启发的 24 项品格优势",
  framework: "VIA 品格优势分类：智慧、勇气、仁爱、公正、节制与超越六大美德下的 24 项优势",
  items: "50 道原创自评题：24 项优势各 2 题，另含 2 道注意力校验，采用 5 点同意度量表。",
  scoring: "每项优势取两题平均分并换算为 0-100；报告会突出你的核心优势，并给出得分较低、适合刻意练习的成长项。",
  validity: "灵感来自 VIA 分类和积极心理学品格优势研究。题目为 MindQuest 原创改编，并非商业版 VIA 量表；结果反映当前自我认知，适合反思与目标设定，不用于招聘或诊断。",
  limitations: [
    "自评可能受到社会赞许倾向和自我认知深度影响。",
    "每题 2 项的简版量表只是快速筛查，不是完整版 VIA 量表。",
    "优势可以通过练习发展；结果描述当前倾向，不是固定特质。",
  ],
  references: [
    "Peterson, C., & Seligman, M. E. P. (2004). Character Strengths and Virtues: A Handbook and Classification.",
    "Niemiec, R. M. (2018). Character Strengths Interventions: A Field Guide for Practitioners.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const N_BACK_INFO_ZH: AssessmentInfo = {
  key: "n-back",
  name: "工作记忆 N-Back",
  subtitle: "2-Back 客观任务",
  framework: "N-back 工作记忆更新范式（Kirchner, 1958；Jaeggi et al., 2008）",
  items: "3 轮练习加 24 轮正式：逐轮显示一个字母，判断当前字母是否与两个位置之前的字母相同。",
  scoring: "综合准确率、信号检测 d-prime 和平均反应时间计算得分，越高表示工作记忆更新越高效。",
  validity: "N-back 是工作记忆和执行更新领域广泛使用的实验范式。这是一个简版筛查任务，结果是基于表现的能力估计，不是临床认知评估。",
  limitations: [
    "任务较短，信度有限。",
    "注意力、疲劳和策略会影响表现。",
    "不能单独用于临床或正式招聘决策。",
  ],
  references: [
    "Kirchner, W. K. (1958). Age differences in short-term retention of rapidly changing information.",
    "Jaeggi, S. M., et al. (2008). Improving fluid intelligence with training on working memory.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const PROCESSING_SPEED_INFO_ZH: AssessmentInfo = {
  key: "processing-speed",
  name: "处理速度与一致性",
  subtitle: "知觉速度 · 反应稳定性",
  framework: "认知速度研究中的知觉速度与反应一致性范式，包括数字/符号划消与反应时间变异性方法",
  items: "3 轮练习加 24 轮正式：先显示目标符号，再显示六个符号，参与者需要尽快判断目标是否出现；每轮都记录反应时间。",
  scoring: "综合准确率（50%）、基于平均反应时间的速度分（30%）和任务内反应时间一致性的稳定性分（20%）。",
  validity: "处理速度与个体内反应时间变异性是公认的认知表现构念。这是简版筛查任务，结果反映单次表现，会受疲劳、注意力、策略和设备影响。",
  limitations: [
    "任务较短，信度有限。",
    "设备、网络和练习效应会影响反应时间测量。",
    "不能单独用于临床或正式招聘决策。",
  ],
  references: [
    "Jensen, A. R. (2006). Clocking the Mind: Mental Chronometry and Individual Differences.",
    "MacDonald, S. W. S., Nyberg, L., & Bäckman, L. (2006). Intra-individual variability in behavior: Links to brain structure, cognition, and aging.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const TASK_SWITCHING_INFO_ZH: AssessmentInfo = {
  key: "task-switching",
  name: "任务切换",
  subtitle: "认知灵活性 · 切换成本",
  framework: "提示式任务切换范式（Monsell, 2003；Rogers & Monsell, 1995），测量两种判断规则之间切换的成本",
  items: "3 轮练习加 40 轮正式：在颜色编码的“奇偶”和“大小”两种规则之间切换判断单个数字，每轮都记录反应时间。",
  scoring: "综合准确率（60%）、基于平均反应时间的速度分（20%）和基于切换成本的切换效率分（20%）。切换成本越低，规则切换越灵活。",
  validity: "任务切换是认知灵活性与执行控制的核心测量。这个简版任务估计你在规则之间切换的效率；练习、疲劳和策略会影响结果。",
  limitations: [
    "短任务中的切换成本估计存在噪声。",
    "表现受注意力、阅读速度和策略影响。",
    "不能单独用于临床或正式招聘决策。",
  ],
  references: [
    "Rogers, R. D., & Monsell, S. (1995). Costs of a predictable switch between simple cognitive tasks.",
    "Monsell, S. (2003). Task switching.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const JUNGIAN_INFO_ZH: AssessmentInfo = {
  key: "jungian",
  name: "荣格认知功能测试",
  subtitle: "八种认知功能 · 主导功能与盲点",
  framework: "荣格心理类型中的八种认知功能（Ni、Ne、Si、Se、Ti、Te、Fi、Fe）以及内倾/外倾、感知/判断态度轴",
  items: "40 道原创自评题，每个功能 5 题，采用 5 点同意度量表。",
  scoring: "每个功能取题目平均分并映射为 0-100；主导、辅助和盲点功能来自八个分数的排序；态度分数来自内倾/外倾与感知/判断两组功能平均。",
  validity: "受荣格《心理类型》和现代认知功能框架（包括 Beebe 模型）启发。这是原创自评改编，结果描述当前偏好与习惯，不是临床分类或经过认证的类型量表。",
  limitations: [
    "自评结果会受到当下情绪、情境和自我认知影响。",
    "题目是原创改编，不是经过验证的商业类型量表。",
    "认知功能标签是地图，不是固定身份。",
  ],
  references: [
    "Jung, C. G. (1921). Psychological Types.",
    "Beebe, J. (2006). Evolving the eight-function model.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const CRITICAL_THINKING_INFO_ZH: AssessmentInfo = {
  key: "critical-thinking",
  name: "批判性思维测评",
  subtitle: "假设 · 演绎 · 推断 · 论证评估",
  framework: "Watson-Glaser 风格的推理任务：识别假设、逻辑演绎、推断判断、论证评估",
  items: "12 道原创题：每个子维度 3 题，以简短职场情境呈现，二到三个选项。",
  scoring: "每个子维度取正确率，总分是 12 题的整体正确率。分数是本次推理表现的快照，不是 IQ 估计。",
  validity: "此类批判性思维任务在高等教育和职业选拔中被广泛用于评估时间压力下的分析推理。题目是 Watson-Glaser 形式的原创改编，测量一次表现样本，可通过练习提升。",
  limitations: [
    "单次短版是粗略快照，不是经过验证的选拔工具。",
    "成绩受注意力、阅读速度和语言熟悉度影响。",
    "结果用于教育和自我反思，不是诊断或录用筛选结果。",
  ],
  references: [
    "Watson, G., & Glaser, E. M. (1980). Watson-Glaser Critical Thinking Appraisal manual.",
    "Ennis, R. H. (1989). Critical thinking and subject specificity: Clarification and needed research.",
  ],
  disclaimer: DISCLAIMER_ZH,
};

export const DISC_INFO_ZH: AssessmentInfo = {
  key: "disc",
  name: "工作风格测评",
  subtitle: "DISC 风格 · D · I · S · C",
  framework: "DISC 行为风格概念（支配、影响、稳健、谨慎），使用原创题目改编",
  items: "24 组二选一，均匀覆盖六种风格组合。",
  scoring: "每个风格按 12 次可能选择中选中该风格的占比换算为 0-100；主导风格是最高分，平衡度反映前两名之间的差距。",
  validity: "DISC 风格模型被广泛用于入职和团队沟通，描述可观察的工作偏好。题目为原创改编；结果描述偏好行为风格，不是人格病理或工作绩效。",
  limitations: [
    "二选一偏好会随情境和时间变化。",
    "风格标签适合沟通，不适合录用判断或临床使用。",
    "结果用于教育和自我反思，不是诊断。",
  ],
  references: [
    "Marston, W. M. (1928). Emotions of Normal People.",
    "Sugerman, J., Scullard, M., & Wilhelm, E. (2011). The 8 Dimensions of Leadership: DISC Strategies for Becoming a Better Leader.",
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
  resilience: RESILIENCE_INFO_ZH,
  lifestyle: LIFESTYLE_INFO_ZH,
  financial: FINANCIAL_INFO_ZH,
  decision: DECISION_INFO_ZH,
  "critical-thinking": CRITICAL_THINKING_INFO_ZH,
  disc: DISC_INFO_ZH,
  sjt: SJT_INFO_ZH,
  wellbeing: WELLBEING_INFO_ZH,
  interpersonal: INTERPERSONAL_INFO_ZH,
  risk: RISK_INFO_ZH,
  "cognitive-lab": COGNITIVE_LAB_INFO_ZH,
  chronotype: CHRONOTYPE_INFO_ZH,
  "brain-dominance": BRAIN_DOMINANCE_INFO_ZH,
  "learning-style": LEARNING_STYLE_INFO_ZH,
  "character-strengths": CHARACTER_STRENGTHS_INFO_ZH,
  "n-back": N_BACK_INFO_ZH,
  "processing-speed": PROCESSING_SPEED_INFO_ZH,
  "task-switching": TASK_SWITCHING_INFO_ZH,
  "jungian": JUNGIAN_INFO_ZH,
};

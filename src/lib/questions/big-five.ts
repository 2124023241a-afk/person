export interface BigFiveQuestion {
  id: number;
  text: string;
  dimension: "openness" | "conscientiousness" | "extraversion" | "agreeableness" | "neuroticism";
  reversed: boolean;
  attentionCheck?: boolean;
  expectedScore?: number;
}

export const bigFiveQuestions: BigFiveQuestion[] = [
  // === Openness to Experience (10 items) ===
  { id: 1, text: "I enjoy tackling complex theoretical problems that require deep reflection.", dimension: "openness", reversed: false },
  { id: 2, text: "I prefer routine tasks over ones that demand creative thinking.", dimension: "openness", reversed: true },
  { id: 3, text: "Art, music, and literature genuinely move me on an emotional level.", dimension: "openness", reversed: false },
  { id: 4, text: "I rarely find myself curious about how things work beneath the surface.", dimension: "openness", reversed: true },
  { id: 5, text: "I actively seek out experiences that challenge my existing worldview.", dimension: "openness", reversed: false },
  { id: 6, text: "I find discussions about philosophy or abstract ideas exhausting rather than stimulating.", dimension: "openness", reversed: true },
  { id: 7, text: "When I encounter an unfamiliar concept, my first instinct is to research it deeply.", dimension: "openness", reversed: false },
  { id: 8, text: "I tend to stick with tried-and-tested methods rather than experimenting with new approaches.", dimension: "openness", reversed: true },
  { id: 9, text: "I frequently generate original ideas that others describe as unconventional.", dimension: "openness", reversed: false },
  { id: 10, text: "I have difficulty appreciating avant-garde or experimental forms of art and music.", dimension: "openness", reversed: true },

  // === Conscientiousness (10 items) ===
  { id: 11, text: "I complete tasks well ahead of deadlines rather than at the last moment.", dimension: "conscientiousness", reversed: false },
  { id: 12, text: "My workspace tends to become disorganized unless I make a deliberate effort to maintain it.", dimension: "conscientiousness", reversed: true },
  { id: 13, text: "I double-check important work for errors before considering it finished.", dimension: "conscientiousness", reversed: false },
  { id: 14, text: "I often underestimate how long tasks will take and end up rushing at the end.", dimension: "conscientiousness", reversed: true },
  { id: 15, text: "When I commit to a goal, I follow through even when motivation wanes.", dimension: "conscientiousness", reversed: false },
  { id: 16, text: "I frequently misplace important items like keys, documents, or devices.", dimension: "conscientiousness", reversed: true },
  { id: 17, text: "I maintain a structured daily routine and feel unsettled when it's disrupted.", dimension: "conscientiousness", reversed: false },
  { id: 18, text: "I tend to start projects enthusiastically but struggle to complete them.", dimension: "conscientiousness", reversed: true },
  { id: 19, text: "I keep detailed records and can readily access information from months ago.", dimension: "conscientiousness", reversed: false },
  { id: 20, text: "I make decisions impulsively without thoroughly weighing the consequences.", dimension: "conscientiousness", reversed: true },

  // === Extraversion (10 scored items + 1 attention check) ===
  { id: 21, text: "I feel energized and engaged after extended social interactions.", dimension: "extraversion", reversed: false },
  { id: 22, text: "I need significant alone time to recharge after being around people for hours.", dimension: "extraversion", reversed: true },
  { id: 23, text: "In group settings, I naturally take the lead in steering conversations.", dimension: "extraversion", reversed: false },
  { id: 24, text: "I prefer to observe and listen rather than actively participate in large discussions.", dimension: "extraversion", reversed: true },
  { id: 25, text: "I actively build and maintain a wide professional and social network.", dimension: "extraversion", reversed: false },
  { id: 26, text: "Networking events feel draining and I attend them only when professionally necessary.", dimension: "extraversion", reversed: true },
  { id: 27, text: "I derive genuine pleasure from being the center of attention in social situations.", dimension: "extraversion", reversed: false },
  { id: 28, text: "I prefer one-on-one conversations over addressing large groups.", dimension: "extraversion", reversed: true },
  { id: 29, text: "My energy level visibly rises when I enter a lively, crowded environment.", dimension: "extraversion", reversed: false },
  { id: 51, text: "This is an attention check - please select 'Disagree' to confirm you are reading each statement carefully.", dimension: "extraversion", reversed: false, attentionCheck: true, expectedScore: 2 },
  { id: 30, text: "I consciously avoid situations where I might be called upon to speak or perform.", dimension: "extraversion", reversed: true },

  // === Agreeableness (10 items) ===
  { id: 31, text: "I genuinely invest time in understanding other people's perspectives, even when I disagree.", dimension: "agreeableness", reversed: false },
  { id: 32, text: "I believe people often exaggerate their problems to gain sympathy or attention.", dimension: "agreeableness", reversed: true },
  { id: 33, text: "I consistently go out of my way to help colleagues who are struggling with their workload.", dimension: "agreeableness", reversed: false },
  { id: 34, text: "In negotiations, I prioritize getting the best outcome for myself over finding a middle ground.", dimension: "agreeableness", reversed: true },
  { id: 35, text: "I can sense when someone is uncomfortable and adjust my behavior to put them at ease.", dimension: "agreeableness", reversed: false },
  { id: 36, text: "I find it difficult to forgive people who have wronged me, even after they apologize.", dimension: "agreeableness", reversed: true },
  { id: 37, text: "I enjoy mediating conflicts and helping people find common ground.", dimension: "agreeableness", reversed: false },
  { id: 38, text: "I tend to be skeptical of people's motives until they prove themselves trustworthy.", dimension: "agreeableness", reversed: true },
  { id: 39, text: "I celebrate the achievements of others as enthusiastically as I celebrate my own.", dimension: "agreeableness", reversed: false },
  { id: 40, text: "I have been told that I can be overly critical or blunt in my feedback to others.", dimension: "agreeableness", reversed: true },

  // === Neuroticism / Emotional Stability (10 scored items + 1 attention check) ===
  { id: 41, text: "I find myself replaying negative events in my mind long after they occurred.", dimension: "neuroticism", reversed: false },
  { id: 42, text: "I remain calm and composed even in high-pressure, time-critical situations.", dimension: "neuroticism", reversed: true },
  { id: 43, text: "Minor setbacks can disproportionately affect my mood for the rest of the day.", dimension: "neuroticism", reversed: false },
  { id: 44, text: "I bounce back quickly from disappointments without dwelling on what went wrong.", dimension: "neuroticism", reversed: true },
  { id: 45, text: "I frequently experience physical symptoms of anxiety before important events.", dimension: "neuroticism", reversed: false },
  { id: 46, text: "I maintain emotional equilibrium even when people around me are visibly distressed.", dimension: "neuroticism", reversed: true },
  { id: 47, text: "My emotional reactions are more intense than what the situation objectively warrants.", dimension: "neuroticism", reversed: false },
  { id: 48, text: "I rarely feel overwhelmed, even when managing multiple demanding responsibilities simultaneously.", dimension: "neuroticism", reversed: true },
  { id: 49, text: "I am easily startled or rattled by unexpected changes in my environment or schedule.", dimension: "neuroticism", reversed: false },
  { id: 52, text: "This is an attention check - please select 'Agree' to confirm you are reading each statement carefully.", dimension: "neuroticism", reversed: false, attentionCheck: true, expectedScore: 4 },
  { id: 50, text: "I would describe my default emotional state as serene and untroubled.", dimension: "neuroticism", reversed: true },
];

export const bigFiveDimensions = [
  { key: "openness", label: "Openness to Experience", labelZh: "经验开放性", labelJa: "経験への開放性" },
  { key: "conscientiousness", label: "Conscientiousness", labelZh: "尽责性", labelJa: "誠実性" },
  { key: "extraversion", label: "Extraversion", labelZh: "外向性", labelJa: "外向性" },
  { key: "agreeableness", label: "Agreeableness", labelZh: "宜人性", labelJa: "協調性" },
  { key: "neuroticism", label: "Emotional Stability", labelZh: "情绪稳定性", labelJa: "感情的安定性" },
];

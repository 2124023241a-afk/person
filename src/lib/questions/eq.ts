export type EQKey =
  | "selfAwareness"
  | "emotionRegulation"
  | "empathy"
  | "communication"
  | "conflictResolution"
  | "collaboration";

export interface EQQuestion {
  id: number;
  text: string;
  dimension: EQKey;
}

export const eqDimensions: Array<{ key: EQKey; label: string; labelZh: string; labelJa: string }> = [
  { key: "selfAwareness", label: "Self-Awareness", labelZh: "自我觉察", labelJa: "自己認識" },
  { key: "emotionRegulation", label: "Emotion Regulation", labelZh: "情绪调节", labelJa: "感情調整" },
  { key: "empathy", label: "Empathy", labelZh: "同理心", labelJa: "共感" },
  { key: "communication", label: "Communication", labelZh: "沟通表达", labelJa: "コミュニケーション" },
  { key: "conflictResolution", label: "Conflict Resolution", labelZh: "冲突处理", labelJa: "対立解決" },
  { key: "collaboration", label: "Collaboration", labelZh: "合作影响", labelJa: "協働" },
];

export const eqQuestions: EQQuestion[] = [
  { id: 1, text: "I can name what I am feeling in the middle of a difficult moment.", dimension: "selfAwareness" },
  { id: 2, text: "I notice how my mood affects my decisions.", dimension: "selfAwareness" },
  { id: 3, text: "I can describe my triggers for stress or anger.", dimension: "selfAwareness" },
  { id: 4, text: "I regularly reflect on how my behavior affects others.", dimension: "selfAwareness" },
  { id: 5, text: "I recognize when I am being defensive before it escalates.", dimension: "selfAwareness" },
  { id: 6, text: "When I feel angry, I can calm myself before responding.", dimension: "emotionRegulation" },
  { id: 7, text: "I can keep working even when I am disappointed.", dimension: "emotionRegulation" },
  { id: 8, text: "I use concrete strategies to reduce stress.", dimension: "emotionRegulation" },
  { id: 9, text: "I rarely let a bad moment ruin the rest of my day.", dimension: "emotionRegulation" },
  { id: 10, text: "I can pause and choose my response instead of reacting.", dimension: "emotionRegulation" },
  { id: 11, text: "I can tell when someone is upset even if they hide it.", dimension: "empathy" },
  { id: 12, text: "I consider how my words will land before speaking.", dimension: "empathy" },
  { id: 13, text: "I listen to understand rather than to reply.", dimension: "empathy" },
  { id: 14, text: "I can sense the emotional climate of a room.", dimension: "empathy" },
  { id: 15, text: "I adjust my tone when I notice someone is uncomfortable.", dimension: "empathy" },
  { id: 16, text: "I can express a complex idea clearly.", dimension: "communication" },
  { id: 17, text: "I ask questions that help others open up.", dimension: "communication" },
  { id: 18, text: "I give feedback without blaming or attacking.", dimension: "communication" },
  { id: 19, text: "I can say no clearly and kindly.", dimension: "communication" },
  { id: 20, text: "I adapt my message to the listener.", dimension: "communication" },
  { id: 21, text: "I can stay calm when disagreements get heated.", dimension: "conflictResolution" },
  { id: 22, text: "I separate the problem from the person during conflict.", dimension: "conflictResolution" },
  { id: 23, text: "I look for solutions that work for both sides.", dimension: "conflictResolution" },
  { id: 24, text: "I can apologize sincerely when I am wrong.", dimension: "conflictResolution" },
  { id: 25, text: "I bring up issues directly instead of letting them build.", dimension: "conflictResolution" },
  { id: 26, text: "I share credit and make others feel valued.", dimension: "collaboration" },
  { id: 27, text: "I coordinate tasks smoothly with teammates.", dimension: "collaboration" },
  { id: 28, text: "I can influence a group without dominating it.", dimension: "collaboration" },
  { id: 29, text: "I follow through on commitments others rely on.", dimension: "collaboration" },
  { id: 30, text: "I help raise the quality of a team's work.", dimension: "collaboration" },
];

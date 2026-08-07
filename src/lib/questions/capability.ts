export type CapabilityKey =
  | "strength"
  | "endurance"
  | "flexibility"
  | "coordination"
  | "vocabulary"
  | "expression"
  | "comprehension"
  | "planning"
  | "focus"
  | "collaboration"
  | "adaptability";

export interface CapabilityQuestion {
  id: number;
  text: string;
  dimension: CapabilityKey;
}

export const capabilityDimensions: Array<{ key: CapabilityKey; label: string; labelZh: string; labelJa: string; section: "body" | "language" | "work" }> = [
  { key: "strength", label: "Strength", labelZh: "力量", labelJa: "筋力", section: "body" },
  { key: "endurance", label: "Endurance", labelZh: "耐力", labelJa: "持久力", section: "body" },
  { key: "flexibility", label: "Flexibility", labelZh: "柔韧", labelJa: "柔軟性", section: "body" },
  { key: "coordination", label: "Coordination", labelZh: "协调", labelJa: "協調性", section: "body" },
  { key: "vocabulary", label: "Vocabulary", labelZh: "词汇", labelJa: "語彙", section: "language" },
  { key: "expression", label: "Expression", labelZh: "表达", labelJa: "表現", section: "language" },
  { key: "comprehension", label: "Comprehension", labelZh: "理解", labelJa: "理解", section: "language" },
  { key: "planning", label: "Planning", labelZh: "计划", labelJa: "計画", section: "work" },
  { key: "focus", label: "Focus", labelZh: "专注", labelJa: "集中", section: "work" },
  { key: "collaboration", label: "Collaboration", labelZh: "协作", labelJa: "協働", section: "work" },
  { key: "adaptability", label: "Adaptability", labelZh: "适应", labelJa: "適応", section: "work" },
];

export const capabilityQuestions: CapabilityQuestion[] = [
  // Body & Athletic
  { id: 1, text: "I can carry out physically demanding tasks without quick fatigue.", dimension: "strength" },
  { id: 2, text: "My muscular strength holds up through a full day.", dimension: "strength" },
  { id: 3, text: "I can lift and move everyday heavy objects without strain.", dimension: "strength" },
  { id: 4, text: "I can sustain moderate physical activity for 30+ minutes.", dimension: "endurance" },
  { id: 5, text: "My energy holds up through a long active day.", dimension: "endurance" },
  { id: 6, text: "I keep a steady pace during walks, hikes, or cardio sessions.", dimension: "endurance" },
  { id: 7, text: "I can easily bend, stretch, and reach without stiffness.", dimension: "flexibility" },
  { id: 8, text: "My joints feel mobile enough for daily movement.", dimension: "flexibility" },
  { id: 9, text: "I maintain a regular stretching or mobility routine.", dimension: "flexibility" },
  { id: 10, text: "I can catch, throw, or strike moving objects accurately.", dimension: "coordination" },
  { id: 11, text: "I learn new physical movements quickly after demonstration.", dimension: "coordination" },
  { id: 12, text: "I stay balanced during quick changes of direction.", dimension: "coordination" },
  // Language
  { id: 13, text: "I understand most words I read in books or articles.", dimension: "vocabulary" },
  { id: 14, text: "I can infer the precise meaning of unfamiliar words from context.", dimension: "vocabulary" },
  { id: 15, text: "I notice nuances between similar words.", dimension: "vocabulary" },
  { id: 16, text: "I can write a clear paragraph explaining an idea.", dimension: "expression" },
  { id: 17, text: "I can tell a story or explain a process in order.", dimension: "expression" },
  { id: 18, text: "I find the right words quickly when speaking.", dimension: "expression" },
  { id: 19, text: "I understand the main points after reading a dense article.", dimension: "comprehension" },
  { id: 20, text: "I can follow complex instructions without rereading.", dimension: "comprehension" },
  { id: 21, text: "I grasp implied meaning or tone in written messages.", dimension: "comprehension" },
  // Work
  { id: 22, text: "I break large tasks into clear steps.", dimension: "planning" },
  { id: 23, text: "I estimate time well and meet deadlines.", dimension: "planning" },
  { id: 24, text: "I keep priorities clear when many tasks compete.", dimension: "planning" },
  { id: 25, text: "I can concentrate for 45+ minutes without checking distractions.", dimension: "focus" },
  { id: 26, text: "I return to work quickly after interruptions.", dimension: "focus" },
  { id: 27, text: "I notice when I am losing focus and adjust.", dimension: "focus" },
  { id: 28, text: "I coordinate smoothly with coworkers or teammates.", dimension: "collaboration" },
  { id: 29, text: "I communicate expectations clearly in group work.", dimension: "collaboration" },
  { id: 30, text: "I support others without taking over their tasks.", dimension: "collaboration" },
  { id: 31, text: "I adjust plans quickly when circumstances change.", dimension: "adaptability" },
  { id: 32, text: "I stay calm when priorities shift at short notice.", dimension: "adaptability" },
  { id: 33, text: "I learn new tools or processes faster than most.", dimension: "adaptability" },
];

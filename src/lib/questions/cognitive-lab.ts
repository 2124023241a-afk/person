export interface LabColor {
  key: string;
  en: string;
  zh: string;
  ja: string;
}

export const LAB_COLORS: LabColor[] = [
  { key: "red", en: "Red", zh: "红", ja: "赤" },
  { key: "blue", en: "Blue", zh: "蓝", ja: "青" },
  { key: "green", en: "Green", zh: "绿", ja: "緑" },
  { key: "yellow", en: "Yellow", zh: "黄", ja: "黄" },
];

export interface ReasoningItem {
  id: number;
  promptEn: string;
  promptZh: string;
  promptJa: string;
  sequence: string;
  options: string[];
  correct: number;
}

export const REASONING_ITEMS: ReasoningItem[] = [
  { id: 1, promptEn: "What comes next in the sequence?", promptZh: "序列中下一个数是什么？", promptJa: "数列の次に来る数は？", sequence: "2, 4, 6, ?", options: ["7", "8", "10", "9"], correct: 1 },
  { id: 2, promptEn: "What comes next in the sequence?", promptZh: "序列中下一个数是什么？", promptJa: "数列の次に来る数は？", sequence: "1, 3, 5, ?", options: ["7", "8", "6", "9"], correct: 0 },
  { id: 3, promptEn: "What comes next in the sequence?", promptZh: "序列中下一个数是什么？", promptJa: "数列の次に来る数は？", sequence: "3, 6, 9, ?", options: ["11", "12", "10", "15"], correct: 1 },
  { id: 4, promptEn: "What comes next in the sequence?", promptZh: "序列中下一个数是什么？", promptJa: "数列の次に来る数は？", sequence: "2, 4, 8, ?", options: ["12", "16", "10", "14"], correct: 1 },
  { id: 5, promptEn: "What comes next in the sequence?", promptZh: "序列中下一个数是什么？", promptJa: "数列の次に来る数は？", sequence: "5, 10, 15, ?", options: ["18", "20", "25", "30"], correct: 1 },
  { id: 6, promptEn: "What comes next in the sequence?", promptZh: "序列中下一个数是什么？", promptJa: "数列の次に来る数は？", sequence: "1, 1, 2, 3, 5, ?", options: ["7", "8", "9", "10"], correct: 1 },
];

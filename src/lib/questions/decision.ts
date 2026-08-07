export interface DecisionQuestion {
  id: number;
  text: string;
  options: string[];
  correct: number;
}

export const DECISION_QUESTIONS: DecisionQuestion[] = [
  { id: 1, text: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Mars", "Earth"], correct: 1 },
  { id: 2, text: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
  { id: 3, text: "What is the capital of Japan?", options: ["Osaka", "Kyoto", "Tokyo", "Nagoya"], correct: 2 },
  { id: 4, text: "Which element has atomic number 8?", options: ["Carbon", "Nitrogen", "Oxygen", "Hydrogen"], correct: 2 },
  { id: 5, text: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], correct: 2 },
  { id: 6, text: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
  { id: 7, text: "Who wrote 'Pride and Prejudice'?", options: ["Jane Austen", "Emily Brontë", "George Eliot", "Mary Shelley"], correct: 0 },
  { id: 8, text: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
];

export interface TimePreferencePair {
  id: number;
  immediate: string;
  delayed: string;
}

export const TIME_PREFERENCE_PAIRS: TimePreferencePair[] = [
  { id: 1, immediate: "¥100 today", delayed: "¥110 in 1 week" },
  { id: 2, immediate: "¥100 today", delayed: "¥120 in 1 month" },
  { id: 3, immediate: "¥100 today", delayed: "¥150 in 3 months" },
  { id: 4, immediate: "¥100 today", delayed: "¥200 in 6 months" },
  { id: 5, immediate: "¥100 today", delayed: "¥250 in 1 year" },
  { id: 6, immediate: "¥100 today", delayed: "¥300 in 2 years" },
  { id: 7, immediate: "¥100 today", delayed: "¥400 in 5 years" },
];

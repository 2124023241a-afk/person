// Cognitive Ability item bank.
// Paradigms follow established public methodology (Raven-style matrix
// reasoning, digit-span working memory, timed symbol comparison), but every
// item below is original MindQuest content rather than a reproduction of any
// standardized test.

export type MatrixDifficulty = "easy" | "medium" | "hard" | "expert";

export interface MatrixItem {
  id: number;
  grid: number[][];
  options: number[][];
  correctIndex: number;
  rule: string;
  difficulty: MatrixDifficulty;
  paradigm: string;
}

export interface DigitSpanConfig {
  type: "forward";
  startLength: number;
  maxLength: number;
  trialsPerLength: number;
}

export interface SymbolItem {
  id: number;
  left: string;
  right: string;
  same: boolean;
}

export interface ObjectiveItem {
  id: number;
  prompt: string;
  options: string[];
  correctIndex: number;
}

// Grid cell encoding:
// Bits 0-2: shape (0=circle, 1=square, 2=triangle, 3=diamond, 4=cross, 5=star, 6=heart, 7=pentagon)
// Bits 3-5: fill (0=empty, 1=half, 2=full, 3=striped, 4=dotted, 5=checkered)
// Bits 6-7: rotation (0=0deg, 1=90deg, 2=180deg, 3=270deg)
// Bits 8-10: color (0=gray, 1=blue, 2=green, 3=red, 4=yellow, 5=purple, 6=orange, 7=teal)

// Each grid is 3x3 with the last cell (row 2, col 2) being the missing one (marked as -1)
// Options are 4 possible answers for the missing cell

export const matrixItems: MatrixItem[] = [
  {
    id: 1,
    rule: "Shape progression: circle -> square -> triangle per row",
    difficulty: "easy",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x001, 0x002],
      [0x001, 0x002, 0x000],
      [0x002, 0x000, -1],
    ],
    options: [[0x001], [0x002], [0x000], [0x003]],
    correctIndex: 0,
  },
  {
    id: 2,
    rule: "Fill progression: empty -> half -> full per row",
    difficulty: "easy",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x008, 0x010, 0x018],
      [0x010, 0x018, 0x008],
      [0x018, 0x008, -1],
    ],
    options: [[0x008], [0x018], [0x010], [0x020]],
    correctIndex: 2,
  },
  {
    id: 3,
    rule: "Shape + fill combined: circle/empty -> square/half -> triangle/full",
    difficulty: "easy",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x011, 0x022],
      [0x011, 0x022, 0x000],
      [0x022, 0x000, -1],
    ],
    options: [[0x000], [0x022], [0x011], [0x033]],
    correctIndex: 1,
  },
  {
    id: 4,
    rule: "Color shift: gray -> blue -> green per column",
    difficulty: "medium",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x100, 0x101, 0x102],
      [0x101, 0x102, 0x100],
      [0x102, 0x100, -1],
    ],
    options: [[0x100], [0x102], [0x101], [0x103]],
    correctIndex: 2,
  },
  {
    id: 5,
    rule: "Shape rotates 90deg per row, fill increases",
    difficulty: "medium",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x008, 0x049, 0x082],
      [0x049, 0x082, 0x008],
      [0x082, 0x008, -1],
    ],
    options: [[0x008], [0x082], [0x049], [0x0C3]],
    correctIndex: 2,
  },
  {
    id: 6,
    rule: "Two rules: shape sequence + color alternation per row",
    difficulty: "medium",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x100, 0x111, 0x122],
      [0x111, 0x122, 0x100],
      [0x122, 0x100, -1],
    ],
    options: [[0x100], [0x122], [0x111], [0x133]],
    correctIndex: 1,
  },
  {
    id: 7,
    rule: "Shape + rotation pattern: each row shifts shape by 1, rotation by 90",
    difficulty: "medium",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x041, 0x082],
      [0x081, 0x0C2, 0x003],
      [0x002, 0x043, -1],
    ],
    options: [[0x084], [0x0C4], [0x044], [0x004]],
    correctIndex: 1,
  },
  {
    id: 8,
    rule: "Fill + color: fill pattern matches diagonal, color sums mod 8 per cell",
    difficulty: "hard",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x108, 0x118, 0x128],
      [0x118, 0x128, 0x108],
      [0x128, 0x108, -1],
    ],
    options: [[0x108], [0x128], [0x118], [0x138]],
    correctIndex: 2,
  },
  {
    id: 9,
    rule: "Three rules: shape sequence, fill incremental, color cyclic per row + column",
    difficulty: "hard",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x019, 0x026],
      [0x109, 0x01E, 0x007],
      [0x20E, 0x007, -1],
    ],
    options: [[0x109], [0x01A], [0x01F], [0x008]],
    correctIndex: 0,
  },
  {
    id: 10,
    rule: "Complex: shape xor fill = next cell in row, color rotates in columns",
    difficulty: "hard",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x100, 0x211, 0x322],
      [0x211, 0x322, 0x100],
      [0x322, 0x100, -1],
    ],
    options: [[0x100], [0x322], [0x211], [0x433]],
    correctIndex: 2,
  },
  {
    id: 11,
    rule: "Advanced: shape transforms per row, fill mirrors, color adds across columns",
    difficulty: "hard",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x031, 0x062],
      [0x0A1, 0x0D2, 0x003],
      [0x042, 0x073, -1],
    ],
    options: [[0x0A4], [0x0D5], [0x0C4], [0x084]],
    correctIndex: 0,
  },
  {
    id: 12,
    rule: "Expert: all three properties transform independently per row and column",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x100, 0x219, 0x32E],
      [0x219, 0x32E, 0x107],
      [0x32E, 0x107, -1],
    ],
    options: [[0x100], [0x32E], [0x219], [0x43E]],
    correctIndex: 2,
  },
  {
    id: 13,
    rule: "Shape and fill add across rows and columns; color cycles by column",
    difficulty: "hard",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x109, 0x212],
      [0x009, 0x112, 0x200],
      [0x012, 0x100, -1],
    ],
    options: [[0x209], [0x109], [0x012], [0x102]],
    correctIndex: 0,
  },
  {
    id: 14,
    rule: "Shape and fill add by position; rotation and color advance per row",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x109, 0x212],
      [0x049, 0x152, 0x240],
      [0x092, 0x180, -1],
    ],
    options: [[0x289], [0x209], [0x292], [0x182]],
    correctIndex: 0,
  },
  {
    id: 15,
    rule: "Third cell in each row is the XOR of the first two (shape and fill)",
    difficulty: "hard",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x008, 0x012, 0x01A],
      [0x012, 0x01A, 0x008],
      [0x01A, 0x008, -1],
    ],
    options: [[0x012], [0x01A], [0x008], [0x013]],
    correctIndex: 0,
  },
  {
    id: 16,
    rule: "Star shape is fixed; rotation and color each advance by one step",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x015, 0x255, 0x495],
      [0x6D5, 0x015, 0x255],
      [0x495, 0x6D5, -1],
    ],
    options: [[0x015], [0x255], [0x495], [0x6D5]],
    correctIndex: 0,
  },
  {
    id: 17,
    rule: "Shape cycles by column, fill cycles by row, color alternates by diagonal",
    difficulty: "hard",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x001, 0x002],
      [0x308, 0x309, 0x30A],
      [0x010, 0x011, -1],
    ],
    options: [[0x012], [0x30A], [0x011], [0x10A]],
    correctIndex: 0,
  },
  {
    id: 18,
    rule: "Each step adds one shape, one fill level, and two color steps",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x209, 0x412],
      [0x600, 0x009, 0x212],
      [0x400, 0x609, -1],
    ],
    options: [[0x012], [0x209], [0x212], [0x109]],
    correctIndex: 0,
  },
  {
    id: 19,
    rule: "In each row the third cell is the XOR of the first two; color stays per row",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x012, 0x01A],
      [0x108, 0x112, 0x11A],
      [0x209, 0x212, -1],
    ],
    options: [[0x21B], [0x11A], [0x01B], [0x213]],
    correctIndex: 0,
  },
  {
    id: 20,
    rule: "Every step adds one shape, one fill level, one rotation, and one color step",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x149, 0x292],
      [0x3C3, 0x408, 0x551],
      [0x682, 0x7CB, -1],
    ],
    options: [[0x010], [0x110], [0x012], [0x011]],
    correctIndex: 0,
  },
  {
    id: 21,
    rule: "Column 3 adds columns 1 and 2 in shape and fill; rotation and color advance per row",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x019, 0x001],
      [0x100, 0x119, 0x141],
      [0x200, 0x219, -1],
    ],
    options: [[0x281], [0x141], [0x001], [0x181]],
    correctIndex: 0,
  },
  {
    id: 22,
    rule: "Shape repeats along diagonals; fill and color follow modular waves",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x509, 0x012],
      [0x511, 0x002, 0x508],
      [0x00A, 0x510, -1],
    ],
    options: [[0x001], [0x101], [0x011], [0x501]],
    correctIndex: 0,
  },
  {
    id: 23,
    rule: "Every step adds one shape, two fill levels, and one color step",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x111, 0x20A],
      [0x303, 0x410, 0x509],
      [0x602, 0x713, -1],
    ],
    options: [[0x008], [0x018], [0x108], [0x001]],
    correctIndex: 0,
  },
  {
    id: 24,
    rule: "Shape and fill add by position; rotation and color advance per row (expert variant)",
    difficulty: "expert",
    paradigm: "Raven-style matrix reasoning",
    grid: [
      [0x000, 0x109, 0x212],
      [0x049, 0x152, 0x243],
      [0x092, 0x183, -1],
    ],
    options: [[0x288], [0x289], [0x188], [0x209]],
    correctIndex: 0,
  },
];

export const digitSpanConfig: DigitSpanConfig = {
  type: "forward",
  startLength: 3,
  maxLength: 9,
  trialsPerLength: 2,
};

export const symbolItems: SymbolItem[] = [
  { id: 1, left: "#@$%&", right: "#@$%&", same: true },
  { id: 2, left: "!@#$%", right: "!@#5%", same: false },
  { id: 3, left: "ABC12", right: "ABC12", same: true },
  { id: 4, left: "X7Y9Z", right: "X7Y9Z", same: true },
  { id: 5, left: "M3N4P", right: "M3N4Q", same: false },
  { id: 6, left: "@#$%^", right: "@#$%^", same: true },
  { id: 7, left: "a1b2c", right: "a1b2d", same: false },
  { id: 8, left: "Z9Y8X", right: "Z9Y8X", same: true },
  { id: 9, left: "1a2b3", right: "1a2B3", same: false },
  { id: 10, left: "!@#Ab", right: "!@#Ab", same: true },
  { id: 11, left: "XyZ12", right: "XyZ13", same: false },
  { id: 12, left: "QwErT", right: "QwErT", same: true },
  { id: 13, left: "9a8b7", right: "9a8B7", same: false },
  { id: 14, left: "$%^&*", right: "$%^&*", same: true },
  { id: 15, left: "AbCdE", right: "AbCdF", same: false },
  { id: 16, left: "3x4y5", right: "3x4y5", same: true },
  { id: 17, left: "PqRsT", right: "PqRst", same: false },
  { id: 18, left: "#$%^&", right: "#$%^&", same: true },
  { id: 19, left: "W6X7Y", right: "W6X8Y", same: false },
  { id: 20, left: "1!2@3", right: "1!2@3", same: true },
  { id: 21, left: "A1b2C3", right: "A1b2C4", same: false },
  { id: 22, left: "K9L0M1", right: "K9L0M1", same: true },
  { id: 23, left: "zX8yW7", right: "zX8yW6", same: false },
  { id: 24, left: "Q4wE6r", right: "Q4wE6r", same: true },
];

export const verbalItems: ObjectiveItem[] = [
  { id: 1, prompt: "Which word is closest in meaning to 'elucidate'?", options: ["conceal", "clarify", "repeat", "ignore"], correctIndex: 1 },
  { id: 2, prompt: "'tenacious' most nearly means:", options: ["fragile", "careless", "persistent", "polite"], correctIndex: 2 },
  { id: 3, prompt: "'ephemeral' most nearly means:", options: ["permanent", "noisy", "heavy", "fleeting"], correctIndex: 3 },
  { id: 4, prompt: "'meticulous' most nearly means:", options: ["careful", "careless", "hasty", "rude"], correctIndex: 0 },
  { id: 5, prompt: "'redundant' most nearly means:", options: ["necessary", "clever", "unnecessary", "loud"], correctIndex: 2 },
  { id: 6, prompt: "Which word is the opposite of 'expand'?", options: ["grow", "shrink", "spread", "open"], correctIndex: 1 },
  { id: 7, prompt: "Which word is the opposite of 'scarce'?", options: ["plentiful", "rare", "limited", "tiny"], correctIndex: 0 },
  { id: 8, prompt: "Which word is the opposite of 'candid'?", options: ["honest", "open", "direct", "deceitful"], correctIndex: 3 },
  { id: 9, prompt: "Which word is the opposite of 'vivid'?", options: ["bright", "clear", "dull", "lively"], correctIndex: 2 },
  { id: 10, prompt: "Which word is the opposite of 'lenient'?", options: ["strict", "mild", "gentle", "tolerant"], correctIndex: 0 },
  { id: 11, prompt: "doctor is to hospital as teacher is to:", options: ["book", "school", "student", "lesson"], correctIndex: 1 },
  { id: 12, prompt: "bird is to nest as bee is to:", options: ["hive", "honey", "flower", "wing"], correctIndex: 0 },
  { id: 13, prompt: "paint is to artist as compose is to:", options: ["brush", "canvas", "musician", "gallery"], correctIndex: 2 },
  { id: 14, prompt: "tired is to energy as hungry is to:", options: ["food", "sleep", "work", "water"], correctIndex: 0 },
  { id: 15, prompt: "book is to chapter as tree is to:", options: ["leaf", "root", "forest", "branch"], correctIndex: 3 },
  { id: 16, prompt: "A person who studies the stars is a(n):", options: ["astronomer", "astrologer", "astronaut", "geologist"], correctIndex: 0 },
  { id: 17, prompt: "To make something easier to understand is to:", options: ["complicate", "translate", "simplify", "repeat"], correctIndex: 2 },
  { id: 18, prompt: "A strong feeling of dislike is:", options: ["affection", "aversion", "attraction", "curiosity"], correctIndex: 1 },
  { id: 19, prompt: "Carefully planned to achieve a particular end is:", options: ["deliberate", "accidental", "impulsive", "random"], correctIndex: 0 },
  { id: 20, prompt: "Lasting for a very short time is:", options: ["permanent", "durable", "stable", "transient"], correctIndex: 3 },
];

export const numericalItems: ObjectiveItem[] = [
  { id: 1, prompt: "2, 4, 8, 16, ?", options: ["24", "30", "32", "36"], correctIndex: 2 },
  { id: 2, prompt: "1, 1, 2, 3, 5, 8, ?", options: ["11", "12", "13", "14"], correctIndex: 2 },
  { id: 3, prompt: "3, 6, 11, 18, 27, ?", options: ["36", "38", "40", "42"], correctIndex: 1 },
  { id: 4, prompt: "10, 7, 5, 4, ?", options: ["3", "4", "5", "6"], correctIndex: 1 },
  { id: 5, prompt: "2, 5, 10, 17, 26, ?", options: ["35", "36", "37", "38"], correctIndex: 2 },
  { id: 6, prompt: "If 3 pens cost 9, what do 7 pens cost?", options: ["18", "21", "24", "27"], correctIndex: 1 },
  { id: 7, prompt: "What is 15% of 80?", options: ["10", "12", "14", "16"], correctIndex: 1 },
  { id: 8, prompt: "A train travels 120 km in 2 hours. Its speed in km/h?", options: ["50", "55", "60", "65"], correctIndex: 2 },
  { id: 9, prompt: "What number is 7 more than the product of 6 and 4?", options: ["30", "31", "32", "34"], correctIndex: 1 },
  { id: 10, prompt: "81, 27, 9, 3, ?", options: ["1", "2", "3", "6"], correctIndex: 0 },
  { id: 11, prompt: "If 2x + 6 = 18, x = ?", options: ["5", "6", "7", "8"], correctIndex: 1 },
  { id: 12, prompt: "Average of 4, 6, 8, 10?", options: ["6", "7", "8", "9"], correctIndex: 1 },
  { id: 13, prompt: "How many faces does a cube have?", options: ["4", "5", "6", "8"], correctIndex: 2 },
  { id: 14, prompt: "5 workers build 5 walls in 5 days. 1 worker builds 1 wall in how many days?", options: ["1", "3", "5", "25"], correctIndex: 2 },
  { id: 15, prompt: "1, 4, 9, 16, ?", options: ["20", "24", "25", "30"], correctIndex: 2 },
  { id: 16, prompt: "What is 3/4 of 60?", options: ["40", "45", "50", "55"], correctIndex: 1 },
  { id: 17, prompt: "Sum of angles in a triangle?", options: ["90", "150", "180", "360"], correctIndex: 2 },
  { id: 18, prompt: "If yesterday was Wednesday, what is the day after tomorrow?", options: ["Friday", "Saturday", "Sunday", "Monday"], correctIndex: 1 },
  { id: 19, prompt: "1, 2, 4, 7, 11, ?", options: ["14", "15", "16", "17"], correctIndex: 2 },
  { id: 20, prompt: "A book has 240 pages; you read 25% today. How many pages?", options: ["50", "60", "70", "80"], correctIndex: 1 },
];

export const cognitiveConfig = {
  matrix: { timeLimit: 45, items: matrixItems, label: "Logical Reasoning" },
  symbol: { timeLimit: 3, items: symbolItems, label: "Processing Speed" },
  digitSpan: { label: "Working Memory", config: digitSpanConfig },
};

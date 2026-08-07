export type ValueKey =
  | "selfDirection"
  | "stimulation"
  | "hedonism"
  | "achievement"
  | "power"
  | "security"
  | "conformity"
  | "tradition"
  | "benevolence"
  | "universalism";

export interface ValueQuestion {
  id: number;
  text: string;
  dimension: ValueKey;
}

export const valueDimensions: Array<{ key: ValueKey; label: string; labelZh: string; labelJa: string }> = [
  { key: "selfDirection", label: "Self-Direction", labelZh: "自我导向", labelJa: "自己決定" },
  { key: "stimulation", label: "Stimulation", labelZh: "刺激", labelJa: "刺激" },
  { key: "hedonism", label: "Hedonism", labelZh: "享乐", labelJa: "快楽" },
  { key: "achievement", label: "Achievement", labelZh: "成就", labelJa: "達成" },
  { key: "power", label: "Power", labelZh: "权力", labelJa: "権力" },
  { key: "security", label: "Security", labelZh: "安全", labelJa: "安全" },
  { key: "conformity", label: "Conformity", labelZh: "遵从", labelJa: "従順" },
  { key: "tradition", label: "Tradition", labelZh: "传统", labelJa: "伝統" },
  { key: "benevolence", label: "Benevolence", labelZh: "仁爱", labelJa: "慈愛" },
  { key: "universalism", label: "Universalism", labelZh: "普世关怀", labelJa: "普遍主義" },
];

export const valueQuestions: ValueQuestion[] = [
  // Self-Direction
  { id: 1, text: "I prefer making my own decisions over letting others choose for me.", dimension: "selfDirection" },
  { id: 2, text: "When faced with a problem, I think for myself before looking at the expected answer.", dimension: "selfDirection" },
  { id: 3, text: "I often explore new interests and learn at my own pace.", dimension: "selfDirection" },
  // Stimulation
  { id: 4, text: "I enjoy the thrill of trying things I have never done before.", dimension: "stimulation" },
  { id: 5, text: "A monotonous routine quickly makes me bored.", dimension: "stimulation" },
  { id: 6, text: "I am willing to take some risks for new experiences.", dimension: "stimulation" },
  // Hedonism
  { id: 7, text: "Pleasure and enjoyment are important parts of my life.", dimension: "hedonism" },
  { id: 8, text: "After finishing work, I deliberately reward myself with rest and fun.", dimension: "hedonism" },
  { id: 9, text: "I believe enjoying the moment is a key part of a good life.", dimension: "hedonism" },
  // Achievement
  { id: 10, text: "I like setting challenging goals and working hard to reach them.", dimension: "achievement" },
  { id: 11, text: "Recognition earned through effort gives me a strong sense of accomplishment.", dimension: "achievement" },
  { id: 12, text: "I want my work to be seen as excellent by others.", dimension: "achievement" },
  // Power
  { id: 13, text: "I want to have a voice and influence in important situations.", dimension: "power" },
  { id: 14, text: "I tend to take leadership roles and enjoy being in control.", dimension: "power" },
  { id: 15, text: "Earning others' respect and follow-through matters to me.", dimension: "power" },
  // Security
  { id: 16, text: "I prioritize stability and predictability in my life.", dimension: "security" },
  { id: 17, text: "Before major decisions, I make sure I have enough security.", dimension: "security" },
  { id: 18, text: "I value health, savings, and long-term safety over short-term thrills.", dimension: "security" },
  // Conformity
  { id: 19, text: "I respect rules and try to avoid breaking them.", dimension: "conformity" },
  { id: 20, text: "In a group, I willingly follow accepted norms.", dimension: "conformity" },
  { id: 21, text: "I believe punctuality and following rules show reliability.", dimension: "conformity" },
  // Tradition
  { id: 22, text: "Family traditions and customs passed down matter to me.", dimension: "tradition" },
  { id: 23, text: "I actively learn and continue the cultural practices of my community.", dimension: "tradition" },
  { id: 24, text: "Traditional values give me a sense of belonging.", dimension: "tradition" },
  // Benevolence
  { id: 25, text: "Helping people in need is deeply satisfying to me.", dimension: "benevolence" },
  { id: 26, text: "I will give up personal time to support friends and family.", dimension: "benevolence" },
  { id: 27, text: "I naturally care about others' feelings and take care of them.", dimension: "benevolence" },
  // Universalism
  { id: 28, text: "I care about social fairness and speak up for vulnerable groups.", dimension: "universalism" },
  { id: 29, text: "I value environmental protection and make sustainable choices.", dimension: "universalism" },
  { id: 30, text: "I believe everyone deserves equal opportunity and respect.", dimension: "universalism" },
  // Self-Direction (4th item)
  { id: 31, text: "When a group pushes for consensus, I still keep my own judgment.", dimension: "selfDirection" },
  // Stimulation (4th item)
  { id: 32, text: "I like trips and projects where the plan is only half-fixed.", dimension: "stimulation" },
  // Hedonism (4th item)
  { id: 33, text: "Even on busy days, I make room for small pleasures.", dimension: "hedonism" },
  // Achievement (4th item)
  { id: 34, text: "I measure my progress against ambitious standards.", dimension: "achievement" },
  // Power (4th item)
  { id: 35, text: "I am comfortable making decisions that others must follow.", dimension: "power" },
  // Security (4th item)
  { id: 36, text: "I keep routines and buffers so surprises feel manageable.", dimension: "security" },
  // Conformity (4th item)
  { id: 37, text: "I follow instructions even when I could improvise.", dimension: "conformity" },
  // Tradition (4th item)
  { id: 38, text: "I keep customs alive in how I celebrate or communicate.", dimension: "tradition" },
  // Benevolence (4th item)
  { id: 39, text: "I notice when someone close to me is struggling before they ask.", dimension: "benevolence" },
  // Universalism (4th item)
  { id: 40, text: "I think about how my choices affect people beyond my circle.", dimension: "universalism" },
];

export type CharacterStrengthsKey =
  | "creativity"
  | "curiosity"
  | "judgment"
  | "loveOfLearning"
  | "perspective"
  | "bravery"
  | "perseverance"
  | "honesty"
  | "zest"
  | "love"
  | "kindness"
  | "socialIntelligence"
  | "teamwork"
  | "fairness"
  | "leadership"
  | "forgiveness"
  | "humility"
  | "prudence"
  | "selfRegulation"
  | "appreciationOfBeauty"
  | "gratitude"
  | "hope"
  | "humor"
  | "spirituality";

export interface CharacterStrengthsQuestion {
  id: number;
  text: string;
  dimension: CharacterStrengthsKey;
  attentionCheck?: boolean;
  expectedScore?: number;
}

export const characterStrengthsDimensions: Array<{ key: CharacterStrengthsKey; label: string; labelZh: string }> = [
  { key: "creativity", label: "Creativity", labelZh: "创造力" },
  { key: "curiosity", label: "Curiosity", labelZh: "好奇心" },
  { key: "judgment", label: "Judgment", labelZh: "判断力" },
  { key: "loveOfLearning", label: "Love of Learning", labelZh: "热爱学习" },
  { key: "perspective", label: "Perspective", labelZh: "洞察力" },
  { key: "bravery", label: "Bravery", labelZh: "勇气" },
  { key: "perseverance", label: "Perseverance", labelZh: "毅力" },
  { key: "honesty", label: "Honesty", labelZh: "诚实" },
  { key: "zest", label: "Zest", labelZh: "活力" },
  { key: "love", label: "Love", labelZh: "爱" },
  { key: "kindness", label: "Kindness", labelZh: "善良" },
  { key: "socialIntelligence", label: "Social Intelligence", labelZh: "社交智慧" },
  { key: "teamwork", label: "Teamwork", labelZh: "团队合作" },
  { key: "fairness", label: "Fairness", labelZh: "公平" },
  { key: "leadership", label: "Leadership", labelZh: "领导力" },
  { key: "forgiveness", label: "Forgiveness", labelZh: "宽恕" },
  { key: "humility", label: "Humility", labelZh: "谦逊" },
  { key: "prudence", label: "Prudence", labelZh: "谨慎" },
  { key: "selfRegulation", label: "Self-Regulation", labelZh: "自我调节" },
  { key: "appreciationOfBeauty", label: "Appreciation of Beauty", labelZh: "审美" },
  { key: "gratitude", label: "Gratitude", labelZh: "感恩" },
  { key: "hope", label: "Hope", labelZh: "希望" },
  { key: "humor", label: "Humor", labelZh: "幽默" },
  { key: "spirituality", label: "Spirituality", labelZh: "精神信仰" },
];

export const characterStrengthsQuestions: CharacterStrengthsQuestion[] = [
  { id: 1, text: "I often find original ways to solve everyday problems.", dimension: "creativity" },
  { id: 2, text: "People say I come up with ideas others do not see.", dimension: "creativity" },
  { id: 3, text: "I actively seek out new topics just because they interest me.", dimension: "curiosity" },
  { id: 4, text: "I ask questions before accepting an answer.", dimension: "curiosity" },
  { id: 5, text: "I weigh evidence from both sides before making up my mind.", dimension: "judgment" },
  { id: 6, text: "I can change my opinion when new information is convincing.", dimension: "judgment" },
  { id: 7, text: "I enjoy learning for its own sake, not only for a result.", dimension: "loveOfLearning" },
  { id: 8, text: "I regularly spend time deepening a skill or subject.", dimension: "loveOfLearning" },
  { id: 9, text: "People often ask me to help them see the bigger picture.", dimension: "perspective" },
  { id: 10, text: "I can explain complex situations in a clear, balanced way.", dimension: "perspective" },
  { id: 11, text: "I speak up for what is right even when it is uncomfortable.", dimension: "bravery" },
  { id: 12, text: "I act despite fear when the goal matters.", dimension: "bravery" },
  { id: 13, text: "I finish difficult work even when I feel like giving up.", dimension: "perseverance" },
  { id: 14, text: "I keep returning to long-term goals after setbacks.", dimension: "perseverance" },
  { id: 15, text: "I tell the truth even when a small lie would be easier.", dimension: "honesty" },
  { id: 16, text: "I own my mistakes instead of shifting blame.", dimension: "honesty" },
  { id: 17, text: "I approach most days with energy and enthusiasm.", dimension: "zest" },
  { id: 18, text: "I find ways to make ordinary tasks feel alive.", dimension: "zest" },
  { id: 19, text: "I feel deeply connected to the people I care about.", dimension: "love" },
  { id: 20, text: "I express warmth and care openly.", dimension: "love" },
  { id: 21, text: "I notice when someone needs help and step in.", dimension: "kindness" },
  { id: 22, text: "Small acts of kindness are a natural part of my week.", dimension: "kindness" },
  { id: 23, text: "I can read how people are feeling in a group.", dimension: "socialIntelligence" },
  { id: 24, text: "I adjust what I say so others feel understood.", dimension: "socialIntelligence" },
  { id: 25, text: "I contribute fully to shared goals rather than going solo.", dimension: "teamwork" },
  { id: 26, text: "I make teammates feel included and valued.", dimension: "teamwork" },
  { id: 27, text: "I treat everyone by the same standards, regardless of status.", dimension: "fairness" },
  { id: 28, text: "I speak up when someone is treated unfairly.", dimension: "fairness" },
  { id: 29, text: "I can guide a group toward a goal without dominating.", dimension: "leadership" },
  { id: 30, text: "People trust me to organize and move things forward.", dimension: "leadership" },
  { id: 31, text: "I can let go of resentment after being hurt.", dimension: "forgiveness" },
  { id: 32, text: "I give people a genuine chance after they apologize.", dimension: "forgiveness" },
  { id: 33, text: "I am comfortable acknowledging what I do not know.", dimension: "humility" },
  { id: 34, text: "I let my work speak instead of needing praise.", dimension: "humility" },
  { id: 35, text: "I think through consequences before making important choices.", dimension: "prudence" },
  { id: 36, text: "I avoid unnecessary risks when the cost is high.", dimension: "prudence" },
  { id: 37, text: "I can delay gratification when a long-term goal matters.", dimension: "selfRegulation" },
  { id: 38, text: "I stay disciplined with my habits even when I am tired.", dimension: "selfRegulation" },
  { id: 39, text: "I pause to appreciate art, nature, or craft in daily life.", dimension: "appreciationOfBeauty" },
  { id: 40, text: "Beautiful details can lift my mood quickly.", dimension: "appreciationOfBeauty" },
  { id: 41, text: "I regularly notice things I am thankful for.", dimension: "gratitude" },
  { id: 42, text: "I tell people when their help made a difference.", dimension: "gratitude" },
  { id: 43, text: "I expect good outcomes and keep planning for them.", dimension: "hope" },
  { id: 44, text: "Even in hard times, I can picture a better future.", dimension: "hope" },
  { id: 45, text: "I can laugh at my own mistakes.", dimension: "humor" },
  { id: 46, text: "I use humor to lighten tense moments without hurting anyone.", dimension: "humor" },
  { id: 47, text: "I feel connected to something larger than myself.", dimension: "spirituality" },
  { id: 48, text: "My sense of meaning guides my daily choices.", dimension: "spirituality" },
  { id: 49, text: "This is an attention check - please select 'Agree' to confirm you are reading each statement carefully.", dimension: "creativity", attentionCheck: true, expectedScore: 4 },
  { id: 50, text: "This is an attention check - please select 'Disagree' to confirm you are reading each statement carefully.", dimension: "hope", attentionCheck: true, expectedScore: 2 },
];

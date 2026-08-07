// Translates the English quality warnings produced by checkResponseQuality
// into Japanese for ja-mode report pages.
const dimJa: Record<string, string> = {
  openness: "経験への開放性",
  conscientiousness: "誠実性",
  extraversion: "外向性",
  agreeableness: "協調性",
  neuroticism: "感情的安定性",
  linguistic: "言語的知能",
  logicalMathematical: "論理数学的知能",
  spatial: "空間的知能",
  musical: "音楽的知能",
  bodilyKinesthetic: "身体運動的知能",
  interpersonal: "対人的知能",
  intrapersonal: "内省的知能",
  naturalistic: "自然観察的知能",
  selfDirection: "自己決定",
  stimulation: "刺激",
  hedonism: "快楽",
  achievement: "達成",
  power: "権力",
  security: "安全",
  conformity: "従順",
  tradition: "伝統",
  benevolence: "慈愛",
  universalism: "普遍主義",
  selfAwareness: "自己認識",
  emotionRegulation: "感情調整",
  empathy: "共感",
  communication: "コミュニケーション",
  conflictResolution: "対立解決",
  collaboration: "協働",
  strength: "体力",
  endurance: "持久力",
  flexibility: "柔軟性",
  coordination: "協調性",
  vocabulary: "語彙",
  expression: "表現",
  comprehension: "理解",
  planning: "計画",
  focus: "集中力",
  adaptability: "適応力",
  financial: "財務",
  health: "健康",
  recreational: "レジャー",
  social: "社交",
  ethical: "倫理",
  buffer: "緊急余力",
  cashflow: "キャッシュフロー",
  protection: "保障",
  progress: "資産形成",
};

export function translateWarningJa(w: string): string {
  const lowVariance = w.match(/Low response variance in (\w+)/);
  if (lowVariance) return `${dimJa[lowVariance[1]] || lowVariance[1]}の回答のばらつきが低く、結果の信頼性が低い可能性があります。`;
  const contradictory = w.match(/Contradictory responses detected in (\w+)/);
  if (contradictory) return `${dimJa[contradictory[1]] || contradictory[1]}に矛盾した回答が検出されました：逆転項目の回答が他の項目と一致していません。`;
  const attention = w.match(/(\d+) attention check/);
  if (attention) return `注意力チェック${attention[1]}問に誤答があります。各質問をよく読んでください。`;
  if (w.includes("Very limited range of responses")) return "回答の範囲が非常に限られており、測定の有効性が低い可能性があります。";
  if (w.includes("Every answer selected the same option")) return "すべての回答が同じ選択肢を選んでいます。実際の好みを反映していない可能性があります。";
  if (w.includes("Every answer chose the left option")) return "すべての回答が左側の選択肢を選んでいます。実際の好みを反映していない可能性があります。";
  if (w.includes("Every answer chose the right option")) return "すべての回答が右側の選択肢を選んでいます。実際の好みを反映していない可能性があります。";
  return w;
}

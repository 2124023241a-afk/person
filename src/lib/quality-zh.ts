// Translates the English quality warnings produced by checkResponseQuality
// into Chinese for zh-mode report pages.
const dimZh: Record<string, string> = {
  openness: "经验开放性",
  conscientiousness: "尽责性",
  extraversion: "外向性",
  agreeableness: "宜人性",
  neuroticism: "情绪稳定性",
  linguistic: "语言智能",
  logicalMathematical: "逻辑数学智能",
  spatial: "空间智能",
  musical: "音乐智能",
  bodilyKinesthetic: "身体运动智能",
  interpersonal: "人际智能",
  intrapersonal: "内省智能",
  naturalistic: "自然观察智能",
  selfDirection: "自我导向",
  stimulation: "刺激",
  hedonism: "享乐",
  achievement: "成就",
  power: "权力",
  security: "安全",
  conformity: "遵从",
  tradition: "传统",
  benevolence: "仁爱",
  universalism: "普世关怀",
  selfAwareness: "自我觉察",
  emotionRegulation: "情绪调节",
  empathy: "同理心",
  communication: "沟通",
  conflictResolution: "冲突解决",
  collaboration: "协作",
  strength: "力量",
  endurance: "耐力",
  flexibility: "柔韧性",
  coordination: "协调",
  vocabulary: "词汇",
  expression: "表达",
  comprehension: "理解",
  planning: "规划",
  focus: "专注",
  adaptability: "适应",
  financial: "财务",
  health: "健康",
  recreational: "休闲",
  social: "社交",
  ethical: "道德",
  buffer: "应急缓冲",
  cashflow: "现金流",
  protection: "保障",
  progress: "长期积累",
};

export function translateWarning(w: string): string {
  const lowVariance = w.match(/Low response variance in (\w+)/);
  if (lowVariance) return `${dimZh[lowVariance[1]] || lowVariance[1]}的回答方差过低，结果可能不够可靠。`;
  const contradictory = w.match(/Contradictory responses detected in (\w+)/);
  if (contradictory) return `检测到${dimZh[contradictory[1]] || contradictory[1]}维度存在矛盾回答：反向计分题的回答与其他题目不一致。`;
  const attention = w.match(/(\d+) attention check/);
  if (attention) return `有 ${attention[1]} 道注意力校验题答错，请仔细阅读每道题。`;
  if (w.includes("Very limited range of responses")) return "回答范围非常有限，测评效度可能较低。";
  if (w.includes("Every answer selected the same option")) return "所有回答都选择了同一选项，结果可能无法反映真实偏好。";
  if (w.includes("Every answer chose the left option")) return "所有回答都选择了左侧选项，结果可能无法反映真实偏好。";
  if (w.includes("Every answer chose the right option")) return "所有回答都选择了右侧选项，结果可能无法反映真实偏好。";
  return w;
}

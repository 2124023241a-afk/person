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
};

export function translateWarning(w: string): string {
  const lowVariance = w.match(/Low response variance in (\w+)/);
  if (lowVariance) return `${dimZh[lowVariance[1]] || lowVariance[1]}的回答方差过低，结果可能不够可靠。`;
  const contradictory = w.match(/Contradictory responses detected in (\w+)/);
  if (contradictory) return `检测到${dimZh[contradictory[1]] || contradictory[1]}维度存在矛盾回答：反向计分题的回答与其他题目不一致。`;
  const attention = w.match(/(\d+) attention check/);
  if (attention) return `有 ${attention[1]} 道注意力校验题答错，请仔细阅读每道题。`;
  if (w.includes("Very limited range of responses")) return "回答范围非常有限，测评效度可能较低。";
  return w;
}

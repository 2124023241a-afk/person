export interface CognitionMetricInput {
  score: number | null;
  previous: number | null;
  percentile: number | null;
  sampleSize: number;
}

export interface CognitionReportInput {
  nBack: CognitionMetricInput | null;
  processingSpeed: CognitionMetricInput | null;
  taskSwitching: CognitionMetricInput | null;
  cognitiveLab: CognitionMetricInput | null;
  criticalThinking: CognitionMetricInput | null;
  decision: CognitionMetricInput | null;
}

export interface CognitionMetric {
  key: string;
  labelEn: string;
  labelZh: string;
  labelJa: string;
  score: number;
  previous: number | null;
  trend: number | null;
  percentile: number | null;
  sampleSize: number;
  confidence: number;
}

export interface CognitionDimension {
  key: "attention" | "memory" | "speed" | "flexibility" | "reasoning" | "judgment";
  labelEn: string;
  labelZh: string;
  labelJa: string;
  score: number;
  sources: string[];
}

export interface CognitionReport {
  overallScore: number | null;
  dimensions: CognitionDimension[];
  metrics: CognitionMetric[];
  available: number;
  sampleMin: number;
}

const METRIC_META: Record<string, { labelEn: string; labelZh: string; labelJa: string }> = {
  nBack: { labelEn: "Working Memory N-Back", labelZh: "工作记忆 N-Back", labelJa: "作業記憶 N-Back" },
  processingSpeed: { labelEn: "Processing Speed & Consistency", labelZh: "处理速度与一致性", labelJa: "処理速度と一貫性" },
  taskSwitching: { labelEn: "Task Switching", labelZh: "任务切换", labelJa: "タスク切替" },
  cognitiveLab: { labelEn: "Cognitive Lab", labelZh: "认知实验室", labelJa: "認知ラボ" },
  criticalThinking: { labelEn: "Critical Thinking", labelZh: "批判性思维", labelJa: "批判的思考" },
  decision: { labelEn: "Decision Calibration", labelZh: "决策校准", labelJa: "意思決定校正" },
};

function confidenceFor(sampleSize: number): number {
  if (sampleSize < 10) return 10;
  if (sampleSize < 30) return 7;
  return 5;
}

function avg(values: number[]): number {
  const nums = values.filter((v) => Number.isFinite(v));
  if (nums.length === 0) return 0;
  return Math.round(nums.reduce((s, v) => s + v, 0) / nums.length);
}

export function buildCognitionReport(input: CognitionReportInput): CognitionReport {
  const metrics: CognitionMetric[] = [];
  const metricScore: Record<string, number> = {};
  for (const key of Object.keys(METRIC_META)) {
    const raw = input[key as keyof CognitionReportInput];
    if (!raw || raw.score == null) continue;
    const score = Math.round(Math.max(0, Math.min(100, raw.score)));
    metricScore[key] = score;
    metrics.push({
      key,
      ...METRIC_META[key],
      score,
      previous: raw.previous != null ? Math.round(raw.previous) : null,
      trend: raw.previous != null ? score - Math.round(raw.previous) : null,
      percentile: raw.percentile,
      sampleSize: raw.sampleSize,
      confidence: confidenceFor(raw.sampleSize),
    });
  }

  const dimensionBase = [
    { key: "attention", labelEn: "Attention", labelZh: "注意力", labelJa: "注意力", sources: ["nBack", "taskSwitching", "cognitiveLab"] },
    { key: "memory", labelEn: "Memory Updating", labelZh: "记忆更新", labelJa: "記憶更新", sources: ["nBack"] },
    { key: "speed", labelEn: "Processing Speed", labelZh: "处理速度", labelJa: "処理速度", sources: ["processingSpeed", "cognitiveLab"] },
    { key: "flexibility", labelEn: "Cognitive Flexibility", labelZh: "认知灵活性", labelJa: "認知的柔軟性", sources: ["taskSwitching", "criticalThinking"] },
    { key: "reasoning", labelEn: "Reasoning", labelZh: "推理", labelJa: "推論", sources: ["criticalThinking", "cognitiveLab"] },
    { key: "judgment", labelEn: "Judgment", labelZh: "判断校准", labelJa: "判断校正", sources: ["decision"] },
  ] as const;
  const dimensions: CognitionDimension[] = dimensionBase.map((d) => ({
    ...d,
    sources: [...d.sources],
    score: avg(d.sources.map((s) => metricScore[s as string]).filter((v) => v != null)),
  }));

  const available = metrics.length;
  const overall = available > 0 ? Math.round(metrics.reduce((s, m) => s + m.score, 0) / available) : null;
  const sampleMin = metrics.length > 0 ? Math.min(...metrics.map((m) => m.sampleSize)) : 0;
  return { overallScore: overall, dimensions, metrics, available, sampleMin };
}

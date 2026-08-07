import { buildAbilityProfile, type AbilityMetric } from "./ability-evidence.ts";
import { db } from "./db.ts";

function scoreOr(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? Math.round(value) : 0;
}

function qualityScore(quality: unknown): number {
  const warnings = quality && typeof quality === "object" && "warnings" in quality
    ? (quality as { warnings?: unknown[] }).warnings
    : [];
  return Array.isArray(warnings) && warnings.length === 0 ? 100 : 70;
}

export function buildAbilityProfileForUser(userId: string) {
  const reviews = db.validation.list();
  const ready = (key: string, fallback: boolean) => {
    const review = reviews.find((r) => r.assessmentKey === key);
    return review ? review.enterpriseReady : fallback;
  };

  const metrics: AbilityMetric[] = [];
  const cognitive = db.cognitive.findLatest(userId);
  if (cognitive) {
    metrics.push({
      key: "cognitive",
      labelEn: "Cognitive Ability",
      labelZh: "认知能力",
      labelJa: "認知能力",
      tier: "A",
      score: scoreOr(cognitive.overallScore),
      detail: `Reasoning ${scoreOr(cognitive.logicScore)} / Memory ${scoreOr(cognitive.memorySpan)} / Speed ${scoreOr(cognitive.speedScore)}`,
      detailZh: `推理 ${scoreOr(cognitive.logicScore)} / 记忆 ${scoreOr(cognitive.memorySpan)} / 速度 ${scoreOr(cognitive.speedScore)}`,
      detailJa: `推論 ${scoreOr(cognitive.logicScore)} / 記憶 ${scoreOr(cognitive.memorySpan)} / 速度 ${scoreOr(cognitive.speedScore)}`,
      enterpriseReady: ready("cognitive", true),
    });
    metrics.push({
      key: "cognitive-quality",
      labelEn: "Cognitive Response Quality",
      labelZh: "认知作答质量",
      labelJa: "認知回答品質",
      tier: "C",
      score: qualityScore(cognitive.quality),
      detail: "Attention and timing consistency",
      detailZh: "注意力与作答时间一致性",
      detailJa: "注意力と回答時間の一貫性",
      enterpriseReady: ready("cognitive", true),
    });
  }

  const cognitiveLab = db.cognitiveLab.findLatest(userId);
  if (cognitiveLab) {
    metrics.push({
      key: "cognitive-lab",
      labelEn: "Cognitive Lab",
      labelZh: "认知实验室",
      labelJa: "認知ラボ",
      tier: "A",
      score: scoreOr(cognitiveLab.overallScore),
      detail: `Stroop ${scoreOr(cognitiveLab.stroopScore)} / SART ${scoreOr(cognitiveLab.sartScore)} / Reasoning ${scoreOr(cognitiveLab.reasoningScore)}`,
      detailZh: `Stroop ${scoreOr(cognitiveLab.stroopScore)} / SART ${scoreOr(cognitiveLab.sartScore)} / 推理 ${scoreOr(cognitiveLab.reasoningScore)}`,
      detailJa: `Stroop ${scoreOr(cognitiveLab.stroopScore)} / SART ${scoreOr(cognitiveLab.sartScore)} / 推論 ${scoreOr(cognitiveLab.reasoningScore)}`,
      enterpriseReady: ready("cognitive-lab", true),
    });
  }

  const criticalThinking = db.criticalThinking.findLatest(userId);
  if (criticalThinking) {
    metrics.push({
      key: "critical-thinking",
      labelEn: "Critical Thinking",
      labelZh: "批判性思维",
      labelJa: "批判的思考",
      tier: "A",
      score: scoreOr(criticalThinking.overallScore),
      detail: `Assumptions ${scoreOr(criticalThinking.assumptions)} / Deductions ${scoreOr(criticalThinking.deductions)} / Inferences ${scoreOr(criticalThinking.inferences)} / Arguments ${scoreOr(criticalThinking.arguments)}`,
      detailZh: `假设 ${scoreOr(criticalThinking.assumptions)} / 演绎 ${scoreOr(criticalThinking.deductions)} / 推断 ${scoreOr(criticalThinking.inferences)} / 论证 ${scoreOr(criticalThinking.arguments)}`,
      detailJa: `仮定 ${scoreOr(criticalThinking.assumptions)} / 演繹 ${scoreOr(criticalThinking.deductions)} / 推論 ${scoreOr(criticalThinking.inferences)} / 議論 ${scoreOr(criticalThinking.arguments)}`,
      enterpriseReady: ready("critical-thinking", true),
    });
  }

  const decision = db.decision.findLatest(userId);
  if (decision) {
    metrics.push({
      key: "decision",
      labelEn: "Decision Calibration",
      labelZh: "决策校准",
      labelJa: "意思決定キャリブレーション",
      tier: "A",
      score: scoreOr(decision.decisionIndex),
      detail: `Accuracy ${scoreOr(decision.accuracy)} / Calibration ${scoreOr(decision.calibrationScore)} / Overconfidence ${scoreOr(decision.overconfidence)}`,
      detailZh: `准确率 ${scoreOr(decision.accuracy)} / 校准 ${scoreOr(decision.calibrationScore)} / 过度自信 ${scoreOr(decision.overconfidence)}`,
      detailJa: `正答率 ${scoreOr(decision.accuracy)} / 校正 ${scoreOr(decision.calibrationScore)} / 過信 ${scoreOr(decision.overconfidence)}`,
      enterpriseReady: ready("decision", true),
    });
  }

  const sjt = db.sjt.findLatest(userId);
  if (sjt) {
    metrics.push({
      key: "sjt",
      labelEn: "Workplace Situational Judgment",
      labelZh: "职场情境判断",
      labelJa: "職場状況判断",
      tier: "B",
      score: scoreOr(sjt.overallScore),
      detail: `Communication ${scoreOr(sjt.communicationScore)} / Conflict ${scoreOr(sjt.conflictScore)} / Execution ${scoreOr(sjt.executionScore)} / Collaboration ${scoreOr(sjt.collaborationScore)}`,
      detailZh: `沟通 ${scoreOr(sjt.communicationScore)} / 冲突 ${scoreOr(sjt.conflictScore)} / 执行 ${scoreOr(sjt.executionScore)} / 协作 ${scoreOr(sjt.collaborationScore)}`,
      detailJa: `コミュニケーション ${scoreOr(sjt.communicationScore)} / 対立 ${scoreOr(sjt.conflictScore)} / 実行 ${scoreOr(sjt.executionScore)} / 協働 ${scoreOr(sjt.collaborationScore)}`,
      enterpriseReady: ready("sjt", true),
    });
  }

  const nBack = db.nBack.findLatest(userId);
  if (nBack) {
    metrics.push({
      key: "n-back",
      labelEn: "Working Memory N-Back",
      labelZh: "工作记忆 N-Back",
      labelJa: "作業記憶 N-Back",
      tier: "A",
      score: scoreOr(nBack.score),
      detail: `Accuracy ${Math.round((nBack.accuracy || 0) * 100)} / dPrime ${nBack.dPrime != null ? nBack.dPrime.toFixed(2) : "0.00"} / RT ${Math.round(nBack.avgResponseTime || 0)}ms`,
      detailZh: `准确率 ${Math.round((nBack.accuracy || 0) * 100)} / dPrime ${nBack.dPrime != null ? nBack.dPrime.toFixed(2) : "0.00"} / 反应时间 ${Math.round(nBack.avgResponseTime || 0)}ms`,
      detailJa: `正答率 ${Math.round((nBack.accuracy || 0) * 100)} / dPrime ${nBack.dPrime != null ? nBack.dPrime.toFixed(2) : "0.00"} / 反応時間 ${Math.round(nBack.avgResponseTime || 0)}ms`,
      enterpriseReady: ready("n-back", true),
    });
  }

  const processingSpeed = db.processingSpeed.findLatest(userId);
  if (processingSpeed) {
    metrics.push({
      key: "processing-speed",
      labelEn: "Processing Speed & Consistency",
      labelZh: "处理速度与一致性",
      labelJa: "処理速度と一貫性",
      tier: "A",
      score: scoreOr(processingSpeed.score),
      detail: `Accuracy ${Math.round((processingSpeed.accuracy || 0) * 100)} / Speed ${scoreOr(processingSpeed.speedScore)} / Consistency ${scoreOr(processingSpeed.consistencyScore)} / RT ${Math.round(processingSpeed.avgResponseTime || 0)}ms`,
      detailZh: `准确率 ${Math.round((processingSpeed.accuracy || 0) * 100)} / 速度 ${scoreOr(processingSpeed.speedScore)} / 一致性 ${scoreOr(processingSpeed.consistencyScore)} / 反应时间 ${Math.round(processingSpeed.avgResponseTime || 0)}ms`,
      detailJa: `正答率 ${Math.round((processingSpeed.accuracy || 0) * 100)} / 速度 ${scoreOr(processingSpeed.speedScore)} / 一貫性 ${scoreOr(processingSpeed.consistencyScore)} / 反応時間 ${Math.round(processingSpeed.avgResponseTime || 0)}ms`,
      enterpriseReady: ready("processing-speed", true),
    });
  }

  const taskSwitching = db.taskSwitching.findLatest(userId);
  if (taskSwitching) {
    metrics.push({
      key: "task-switching",
      labelEn: "Task Switching",
      labelZh: "任务切换",
      labelJa: "タスク切替",
      tier: "A",
      score: scoreOr(taskSwitching.score),
      detail: `Accuracy ${Math.round((taskSwitching.accuracy || 0) * 100)} / Switch Cost ${Math.round(taskSwitching.switchCost || 0)}ms / Efficiency ${scoreOr(taskSwitching.efficiencyScore)}`,
      detailZh: `准确率 ${Math.round((taskSwitching.accuracy || 0) * 100)} / 切换成本 ${Math.round(taskSwitching.switchCost || 0)}ms / 效率 ${scoreOr(taskSwitching.efficiencyScore)}`,
      detailJa: `正答率 ${Math.round((taskSwitching.accuracy || 0) * 100)} / 切替コスト ${Math.round(taskSwitching.switchCost || 0)}ms / 効率 ${scoreOr(taskSwitching.efficiencyScore)}`,
      enterpriseReady: ready("task-switching", true),
    });
  }

  return buildAbilityProfile(metrics);
}

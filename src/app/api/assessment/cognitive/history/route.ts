import { asZeroFallback, historyHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = historyHandler({
  repo: db.cognitive,
  fields: [
    "id",
    "logicScore", "logicTime", "logicCorrect", "logicTotal",
    "memorySpan", { key: "memoryBackwardSpan", normalize: asZeroFallback },
    "memoryCorrect", "memoryTotal",
    "speedScore", "speedCorrect", "speedTotal",
    "overallScore", "iqEstimate",
    { key: "verbalScore", normalize: asZeroFallback },
    { key: "verbalCorrect", normalize: asZeroFallback },
    { key: "verbalTotal", normalize: asZeroFallback },
    { key: "numericalScore", normalize: asZeroFallback },
    { key: "numericalCorrect", normalize: asZeroFallback },
    { key: "numericalTotal", normalize: asZeroFallback },
    "createdAt",
  ],
  limit: 100,
});

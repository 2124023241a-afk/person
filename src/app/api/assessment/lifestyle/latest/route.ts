import { asNumber, asString, latestHandler } from "@/lib/assessment-route";
import { db } from "@/lib/db";

export const GET = latestHandler({
  repo: db.lifestyle,
  fields: [
    { key: "id", normalize: asString },
    { key: "sleepHours", normalize: asNumber },
    { key: "sleepQuality", normalize: asNumber },
    { key: "sleepRegular", normalize: asNumber },
    { key: "exerciseDays", normalize: asNumber },
    { key: "moderateMinutes", normalize: asNumber },
    { key: "vigorousMinutes", normalize: asNumber },
    { key: "stepsPerDay", normalize: asNumber },
    { key: "sedentaryHours", normalize: asNumber },
    { key: "stressDays", normalize: asNumber },
    { key: "recoveryQuality", normalize: asNumber },
    { key: "restBreaks", normalize: asNumber },
    { key: "energyAfterWork", normalize: asNumber },
    { key: "workHours", normalize: asNumber },
    { key: "screenHours", normalize: asNumber },
    { key: "pressureLevel", normalize: asNumber },
    { key: "sleepScore", normalize: asNumber },
    { key: "activityScore", normalize: asNumber },
    { key: "recoveryScore", normalize: asNumber },
    { key: "loadScore", normalize: asNumber },
    { key: "energyIndex", normalize: asNumber },
    { key: "metMinutes", normalize: asNumber },
    { key: "createdAt", normalize: asString },
  ],
});

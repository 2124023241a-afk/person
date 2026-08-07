export const LIFESTYLE_FIELDS_JA: Record<string, { label: string; unit?: string }> = {
  sleepHours: { label: "平均睡眠時間", unit: "時間" },
  sleepQuality: { label: "睡眠の質" },
  sleepRegular: { label: "睡眠リズムの規則性" },
  exerciseDays: { label: "週あたりの運動日数", unit: "日" },
  moderateMinutes: { label: "週あたりの中強度運動", unit: "分" },
  vigorousMinutes: { label: "週あたりの高強度運動", unit: "分" },
  stepsPerDay: { label: "1日の平均歩数", unit: "歩" },
  sedentaryHours: { label: "1日の座位時間", unit: "時間" },
  stressDays: { label: "週あたりの高ストレス日数", unit: "日" },
  recoveryQuality: { label: "休息後の回復の質" },
  restBreaks: { label: "1日の休憩回数", unit: "回" },
  energyAfterWork: { label: "仕事後のエネルギー" },
  workHours: { label: "週の仕事・学習時間", unit: "時間" },
  screenHours: { label: "1日のスクリーン時間", unit: "時間" },
  pressureLevel: { label: "現在のプレッシャー度" },
};

export const LIFESTYLE_GROUPS_JA: Record<string, string> = {
  sleep: "睡眠",
  activity: "活動",
  recovery: "回復",
  load: "負荷",
};

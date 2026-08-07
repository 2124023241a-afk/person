export interface LifestyleInputs {
  sleepHours: number;
  sleepQuality: number;
  sleepRegular: number;
  exerciseDays: number;
  moderateMinutes: number;
  vigorousMinutes: number;
  stepsPerDay: number;
  sedentaryHours: number;
  stressDays: number;
  recoveryQuality: number;
  restBreaks: number;
  energyAfterWork: number;
  workHours: number;
  screenHours: number;
  pressureLevel: number;
}

export interface LifestyleScores {
  sleepScore: number;
  activityScore: number;
  recoveryScore: number;
  loadScore: number;
  energyIndex: number;
  metMinutes: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number): number {
  return Math.round(value);
}

export function computeLifestyleScores(input: LifestyleInputs): LifestyleScores {
  const hours = clamp(input.sleepHours, 0, 16);
  const sleepQuality = clamp(input.sleepQuality, 1, 5);
  const sleepRegular = clamp(input.sleepRegular, 1, 5);
  const hoursBase = Math.max(0, 100 - Math.abs(hours - 8) * 18);
  const qualityBase = ((sleepQuality + sleepRegular) / 2 / 5) * 100;
  const sleepScore = round(hoursBase * 0.55 + qualityBase * 0.45);

  const moderate = clamp(input.moderateMinutes, 0, 900);
  const vigorous = clamp(input.vigorousMinutes, 0, 900);
  const metMinutes = Math.round(moderate * 4 + vigorous * 8);
  const metScore = Math.min(100, metMinutes / 6);
  const stepsScore = Math.min(100, (clamp(input.stepsPerDay, 0, 30000) / 10000) * 100);
  let activityScore = metScore * 0.6 + stepsScore * 0.4;
  const sedentary = clamp(input.sedentaryHours, 0, 20);
  if (sedentary >= 10) activityScore -= 30;
  else if (sedentary >= 8) activityScore -= 15;
  activityScore = round(clamp(activityScore, 0, 100));

  const recoveryQuality = clamp(input.recoveryQuality, 1, 5);
  const energyAfterWork = clamp(input.energyAfterWork, 1, 5);
  const restBreaks = clamp(input.restBreaks, 0, 10);
  const recoveryBase = ((recoveryQuality + energyAfterWork) / 2 / 5) * 100 * 0.7 + Math.min(100, restBreaks * 10) * 0.3;
  const stressPenalty = clamp(input.stressDays, 0, 7) * 5;
  const recoveryScore = round(clamp(recoveryBase - stressPenalty, 0, 100));

  const workHours = clamp(input.workHours, 0, 120);
  const workBase = workHours < 30 ? 80 : Math.max(0, 100 - (workHours - 40) * 2);
  const pressureBase = 100 - ((clamp(input.pressureLevel, 1, 5) - 1) / 4) * 100;
  let loadScore = workBase * 0.6 + pressureBase * 0.4;
  const screenHours = clamp(input.screenHours, 0, 20);
  if (screenHours >= 10) loadScore -= 25;
  else if (screenHours >= 8) loadScore -= 10;
  loadScore = round(clamp(loadScore, 0, 100));

  const energyIndex = round(sleepScore * 0.3 + activityScore * 0.25 + recoveryScore * 0.25 + loadScore * 0.2);
  return { sleepScore, activityScore, recoveryScore, loadScore, energyIndex, metMinutes };
}

export function normalizeLifestyleInputs(raw: Record<string, unknown>): LifestyleInputs {
  const num = (key: string, fallback = 0) => {
    const value = Number(raw[key]);
    return Number.isFinite(value) ? value : fallback;
  };
  return {
    sleepHours: clamp(num("sleepHours"), 0, 16),
    sleepQuality: clamp(num("sleepQuality", 3), 1, 5),
    sleepRegular: clamp(num("sleepRegular", 3), 1, 5),
    exerciseDays: Math.round(clamp(num("exerciseDays"), 0, 7)),
    moderateMinutes: Math.round(clamp(num("moderateMinutes"), 0, 900)),
    vigorousMinutes: Math.round(clamp(num("vigorousMinutes"), 0, 900)),
    stepsPerDay: Math.round(clamp(num("stepsPerDay"), 0, 30000)),
    sedentaryHours: clamp(num("sedentaryHours"), 0, 20),
    stressDays: Math.round(clamp(num("stressDays"), 0, 7)),
    recoveryQuality: clamp(num("recoveryQuality", 3), 1, 5),
    restBreaks: Math.round(clamp(num("restBreaks"), 0, 10)),
    energyAfterWork: clamp(num("energyAfterWork", 3), 1, 5),
    workHours: Math.round(clamp(num("workHours"), 0, 120)),
    screenHours: clamp(num("screenHours"), 0, 20),
    pressureLevel: clamp(num("pressureLevel", 3), 1, 5),
  };
}

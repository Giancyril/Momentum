export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  maxXp: number;
}

const LEVEL_THRESHOLDS: { level: number; title: string; requiredTotalXp: number }[] = [
  { level: 1, title: "Rookie", requiredTotalXp: 0 },
  { level: 2, title: "Apprentice", requiredTotalXp: 500 },
  { level: 3, title: "Disciplined", requiredTotalXp: 1200 },
  { level: 4, title: "Conditioned", requiredTotalXp: 2200 },
  { level: 5, title: "Athlete", requiredTotalXp: 3500 },
  { level: 6, title: "Vanguard", requiredTotalXp: 5200 },
  { level: 7, title: "Elite", requiredTotalXp: 7500 },
  { level: 8, title: "Master", requiredTotalXp: 10500 },
  { level: 9, title: "Titan", requiredTotalXp: 14500 },
  { level: 10, title: "Legendary", requiredTotalXp: 20000 },
];

export function calculateLevelFromXp(totalXp: number): LevelInfo {
  let currentLevel = LEVEL_THRESHOLDS[0];
  let nextLevel = LEVEL_THRESHOLDS[1];

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalXp >= LEVEL_THRESHOLDS[i].requiredTotalXp) {
      currentLevel = LEVEL_THRESHOLDS[i];
      nextLevel = LEVEL_THRESHOLDS[i + 1] || {
        level: currentLevel.level + 1,
        title: "Transcendent",
        requiredTotalXp: currentLevel.requiredTotalXp + 6000,
      };
    } else {
      break;
    }
  }

  return {
    level: currentLevel.level,
    title: currentLevel.title,
    minXp: currentLevel.requiredTotalXp,
    maxXp: nextLevel.requiredTotalXp,
  };
}

export function calculateXpForWorkout(reps: number, formScore: number): number {
  // Base XP per completed rep (e.g. 5 XP) + Form Accuracy multiplier (up to 1.5x for 100% form)
  const baseRepXp = Math.max(10, reps * 6);
  const formMultiplier = Math.max(0.8, (formScore || 85) / 100);
  const formBonus = formScore >= 95 ? 50 : formScore >= 90 ? 25 : 0;
  return Math.round(baseRepXp * formMultiplier + formBonus);
}

export function calculateXpForMealLog(isVerified: boolean): number {
  return isVerified ? 75 : 40;
}

export function calculateXpForHabitLog(streakDays: number): number {
  return 50 + Math.min(150, streakDays * 10);
}
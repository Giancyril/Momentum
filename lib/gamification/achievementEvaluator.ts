import { BADGE_REGISTRY, BadgeDefinition, UserAchievement } from "@/types/gamification";

export interface AthleteTelemetrySnapshot {
  streakDays: number;
  totalWorkoutsCompleted: number;
  totalRepsTracked: number;
  highestFormScore: number;
  mealsLoggedCount: number;
}

export function evaluateEligibleBadges(
  telemetry: AthleteTelemetrySnapshot,
  alreadyUnlockedBadgeIds: string[]
): { newlyUnlocked: BadgeDefinition[]; allUnlocked: BadgeDefinition[] } {
  const newlyUnlocked: BadgeDefinition[] = [];
  const allUnlocked: BadgeDefinition[] = [];

  for (const badge of BADGE_REGISTRY) {
    let isEligible = false;

    switch (badge.id) {
      case "first_workout":
        if (telemetry.totalWorkoutsCompleted >= 1) isEligible = true;
        break;
      case "streak_3_days":
        if (telemetry.streakDays >= 3) isEligible = true;
        break;
      case "streak_7_days":
        if (telemetry.streakDays >= 7) isEligible = true;
        break;
      case "perfect_form_squat":
        if (telemetry.highestFormScore >= 95) isEligible = true;
        break;
      case "reps_100_club":
        if (telemetry.totalRepsTracked >= 100) isEligible = true;
        break;
      case "meal_scan_5":
        if (telemetry.mealsLoggedCount >= 5) isEligible = true;
        break;
      case "streak_30_days":
        if (telemetry.streakDays >= 30) isEligible = true;
        break;
      default:
        break;
    }

    if (isEligible) {
      allUnlocked.push(badge);
      if (!alreadyUnlockedBadgeIds.includes(badge.id)) {
        newlyUnlocked.push(badge);
      }
    }
  }

  return { newlyUnlocked, allUnlocked };
}
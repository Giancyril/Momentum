// ── Habit Logging & Progress Types ────────────────────────────────

export interface HabitLog {
  id?: string;
  userId: string;
  logDate: string;          // ISO date: "2026-08-27"
  waterMl: number;
  sleepHours: number;
  weightKg?: number;
  workoutCompleted: boolean;
  customHabits: Record<string, boolean | number | string>;
}

export interface WeeklyInsights {
  id?: string;
  userId: string;
  weekStartDate: string;
  summaryMarkdown: string;
  highlightMetrics: {
    workoutsCompleted: number;
    workoutGoal: number;
    avgCaloriesPerDay: number;
    avgProteinG: number;
    avgSleepHours: number;
    avgWaterMl: number;
    weightDeltaKg?: number;
  };
  generatedAt: string;
}
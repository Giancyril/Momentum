// ── Workout & Exercise Types ───────────────────────────────────────

export type FitnessGoal = "hypertrophy" | "fat_loss" | "endurance" | "general_health";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type EquipmentType =
  | "full_gym"
  | "dumbbells_only"
  | "bodyweight_only"
  | "resistance_bands";

export interface Exercise {
  name: string;
  sets: number;
  reps: string;           // e.g. "8-10" or "15" or "60 seconds"
  restSeconds: number;
  poseTrackingSupported: boolean;
  muscleGroups: string[];
  cues: string;           // Form coaching tip
  videoUrl?: string;
}

export interface WorkoutDay {
  day: number;
  focus: string;
  exercises: Exercise[];
  estimatedDurationMin: number;
}

export interface WorkoutWeek {
  week: number;
  theme: string;          // e.g. "Foundation" or "Progressive Overload"
  days: WorkoutDay[];
}

export interface WorkoutPlan {
  id?: string;
  title: string;
  goal: FitnessGoal;
  experienceLevel: ExperienceLevel;
  durationWeeks: number;
  schedule: WorkoutWeek[];
  safetyNote: string;
}

export interface WorkoutSession {
  exerciseName: string;
  repsCompleted: number;
  setsCompleted: number;
  formAccuracyScore?: number;    // 0-100 from pose engine
  commonFormFlags?: string[];
  completedAt: string;
}
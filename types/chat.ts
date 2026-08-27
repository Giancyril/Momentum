export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages?: ChatMessage[];
}

export interface CoachAthleteContext {
  athleteName: string;
  goal: string;
  experienceLevel: string;
  calorieTarget: number;
  proteinTargetG: number;
  streakDays: number;
  recentWorkouts: {
    exercise: string;
    reps: number;
    formScore: number;
    date: string;
  }[];
  recentHabits: {
    avgWaterMl: number;
    avgSleepHours: number;
    currentWeightKg: number;
  };
}
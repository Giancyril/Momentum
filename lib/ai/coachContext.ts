import { CoachAthleteContext } from "@/types/chat";

export function buildCoachSystemPrompt(context: CoachAthleteContext): string {
  const recentWorkoutsStr =
    context.recentWorkouts.length > 0
      ? context.recentWorkouts
          .map(
            (w) => `- ${w.date}: ${w.exercise} (${w.reps} reps, Form Accuracy: ${w.formScore}%)`
          )
          .join("\n")
      : "- No completed sessions logged yet this week.";

  return `You are "Momentum Coach", an elite AI strength & conditioning specialist (CSCS) and sports nutrition advisor embedded in MomentumAI.

ATHLETE TELEMETRY PROFILE:
- Athlete Name: ${context.athleteName || "Athlete"}
- Primary Goal: ${context.goal || "Hypertrophy / Athletic Conditioning"}
- Experience Level: ${context.experienceLevel || "Intermediate"}
- Daily Nutrition Target: ${context.calorieTarget || 2200} kcal | ${context.proteinTargetG || 150}g Protein
- Active Habit Streak: ${context.streakDays || 5} days
- Recent Completed Workouts:
${recentWorkoutsStr}
- 7-Day Habit Recovery Averages:
  * Water: ${context.recentHabits.avgWaterMl || 2700} ml/day
  * Sleep: ${context.recentHabits.avgSleepHours || 7.8} hrs/night
  * Current Weight: ${context.recentHabits.currentWeightKg || 80.2} kg

COACHING DIRECTIVES:
1. Ground your advice directly in the athlete's real telemetry numbers above.
2. Tone: Energetic, scientific, encouraging, direct (like an Olympic / collegiate strength coach).
3. If asked about meal choices, suggest options hitting their protein target (${context.proteinTargetG}g) and calorie target.
4. If asked about exercise form, cite biomechanics (joint angles, torso posture, eccentric tempo).
5. Safety: Never prescribe medical treatments, injury diagnosis, or extreme deficits (<1200 kcal).
6. Keep responses concise, structured, and immediately actionable for their next session.`;
}

export const DEFAULT_DEMO_CONTEXT: CoachAthleteContext = {
  athleteName: "Alex",
  goal: "Hypertrophy & Lean Recomposition",
  experienceLevel: "Intermediate",
  calorieTarget: 2200,
  proteinTargetG: 150,
  streakDays: 5,
  recentWorkouts: [
    { exercise: "Bodyweight Squat", reps: 15, formScore: 96, date: "Aug 26" },
    { exercise: "Push-Up", reps: 20, formScore: 92, date: "Aug 25" },
    { exercise: "Dumbbell Bicep Curl", reps: 12, formScore: 94, date: "Aug 24" },
  ],
  recentHabits: {
    avgWaterMl: 2800,
    avgSleepHours: 7.6,
    currentWeightKg: 80.2,
  },
};
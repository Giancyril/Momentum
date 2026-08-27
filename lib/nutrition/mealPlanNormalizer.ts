import { PlannedMealItem } from "@/lib/ai/mealPlanPrompts";

export interface NormalizedMealDay {
  dayNumber: number;
  meals: NormalizedMeal[];
  dailyTotals: MacroTotals;
}

export interface NormalizedMeal {
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  name: string;
  description: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  ingredients: string[];
  portionNote: string;
  mealTypeLabel: string;
  mealTypeEmoji: string;
}

export interface MacroTotals {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

const MEAL_META: Record<string, { label: string; emoji: string }> = {
  breakfast: { label: "Breakfast",  emoji: "☀️" },
  lunch:     { label: "Lunch",      emoji: "🌤️" },
  dinner:    { label: "Dinner",     emoji: "🌙" },
  snack:     { label: "Snack",      emoji: "⚡" },
};

export function normalizeMealPlan(
  items: PlannedMealItem[],
  numberOfDays: number
): NormalizedMealDay[] {
  const days: NormalizedMealDay[] = [];

  for (let d = 1; d <= numberOfDays; d++) {
    const dayItems = items.filter((i) => i.dayNumber === d);
    const meals: NormalizedMeal[] = dayItems.map((item) => ({
      mealType: item.mealType,
      name: item.name,
      description: item.description,
      calories: Math.round(item.calories),
      proteinG: Number(item.proteinG.toFixed(1)),
      carbsG: Number(item.carbsG.toFixed(1)),
      fatG: Number(item.fatG.toFixed(1)),
      ingredients: item.ingredients,
      portionNote: item.portionNote,
      mealTypeLabel: MEAL_META[item.mealType]?.label ?? item.mealType,
      mealTypeEmoji: MEAL_META[item.mealType]?.emoji ?? "🍽️",
    }));

    const dailyTotals = meals.reduce<MacroTotals>(
      (acc, m) => ({
        calories: acc.calories + m.calories,
        proteinG: acc.proteinG + m.proteinG,
        carbsG: acc.carbsG + m.carbsG,
        fatG: acc.fatG + m.fatG,
      }),
      { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 }
    );

    days.push({ dayNumber: d, meals, dailyTotals });
  }

  return days;
}

/** Compute how close the plan is to the calorie/protein targets (0–100 score) */
export function scorePlanAccuracy(
  days: NormalizedMealDay[],
  calorieTarget: number,
  proteinTarget: number
): number {
  if (days.length === 0) return 0;
  const avgCal = days.reduce((s, d) => s + d.dailyTotals.calories, 0) / days.length;
  const avgPro = days.reduce((s, d) => s + d.dailyTotals.proteinG, 0) / days.length;
  const calDev = Math.abs(avgCal - calorieTarget) / calorieTarget;
  const proDev = Math.abs(avgPro - proteinTarget) / proteinTarget;
  const score = Math.max(0, 100 - calDev * 100 - proDev * 100);
  return Math.round(score);
}
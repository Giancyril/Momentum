// ── Nutrition & Meal Types ─────────────────────────────────────────

export type NutritionConfidence = "high" | "medium" | "low" | "unverified";

export interface FoodItem {
  name: string;
  portionGrams: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG?: number;
  fdcId?: number;         // USDA FoodData Central ID (present = verified)
  confidence: NutritionConfidence;
  isVerified: boolean;    // false = fallback estimate, show "Estimated" badge
}

export interface MealNutrition {
  totalCalories: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
  items: FoodItem[];
  isFullyVerified: boolean;
  disclaimer: string;
}

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface MealLog {
  id: string;
  userId: string;
  mealType: MealType;
  photoUrl?: string;
  nutrition: MealNutrition;
  loggedAt: string;
}
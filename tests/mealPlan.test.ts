import { describe, it, expect } from "vitest";
import { normalizeMealPlan, scorePlanAccuracy } from "@/lib/nutrition/mealPlanNormalizer";
import type { PlannedMealItem } from "@/lib/ai/mealPlanPrompts";

const mockItems: PlannedMealItem[] = [
  { dayNumber: 1, mealType: "breakfast", name: "Oat Bowl", description: "Hearty oats", calories: 550, proteinG: 37, carbsG: 70, fatG: 14, ingredients: ["oats", "yogurt"], portionNote: "60g oats" },
  { dayNumber: 1, mealType: "lunch",     name: "Chicken Rice", description: "Lean lunch", calories: 704, proteinG: 52, carbsG: 87, fatG: 17, ingredients: ["chicken", "rice"], portionNote: "180g chicken" },
  { dayNumber: 1, mealType: "snack",     name: "Almonds",      description: "Quick snack", calories: 264, proteinG: 22, carbsG: 15, fatG: 10, ingredients: ["almonds"], portionNote: "20g almonds" },
  { dayNumber: 1, mealType: "dinner",    name: "Salmon",       description: "Omega-3 rich", calories: 682, proteinG: 39, carbsG: 78, fatG: 29, ingredients: ["salmon", "sweet potato"], portionNote: "150g salmon" },
];

describe("mealPlanNormalizer", () => {
  it("normalizes items into a day structure", () => {
    const days = normalizeMealPlan(mockItems, 1);
    expect(days).toHaveLength(1);
    expect(days[0].meals).toHaveLength(4);
    expect(days[0].meals[0].mealTypeEmoji).toBe("☀️");
  });

  it("computes correct daily totals", () => {
    const days = normalizeMealPlan(mockItems, 1);
    const totals = days[0].dailyTotals;
    expect(totals.calories).toBe(550 + 704 + 264 + 682);
    expect(totals.proteinG).toBeCloseTo(37 + 52 + 22 + 39, 1);
  });

  it("scores a perfect plan at 100%", () => {
    const days = normalizeMealPlan(mockItems, 1);
    const score = scorePlanAccuracy(days, days[0].dailyTotals.calories, days[0].dailyTotals.proteinG);
    expect(score).toBe(100);
  });

  it("penalizes plans far from calorie target", () => {
    const days = normalizeMealPlan(mockItems, 1);
    const score = scorePlanAccuracy(days, 5000, 300); // wildly off
    expect(score).toBeLessThan(60);
  });

  it("returns empty array for 0 days", () => {
    const days = normalizeMealPlan([], 0);
    expect(days).toHaveLength(0);
  });
});
import { VisionFoodItem } from "@/lib/ai/vision";
import { FoodItem, MealNutrition } from "@/types/nutrition";
import { searchUsdaFood } from "./usdaClient";

export async function groundFoodItems(
  visionItems: VisionFoodItem[]
): Promise<MealNutrition> {
  const groundedItems: FoodItem[] = [];

  for (const item of visionItems) {
    const usdaData = await searchUsdaFood(item.foodName);
    const portionGrams = Math.max(10, item.estimatedGrams || 100);
    const scaleFactor = portionGrams / 100;

    if (usdaData) {
      // USDA Verified Grounded Item
      groundedItems.push({
        name: item.foodName,
        portionGrams,
        calories: Math.round(usdaData.calories * scaleFactor),
        proteinG: Number((usdaData.proteinG * scaleFactor).toFixed(1)),
        carbsG: Number((usdaData.carbsG * scaleFactor).toFixed(1)),
        fatG: Number((usdaData.fatG * scaleFactor).toFixed(1)),
        fiberG: Number((usdaData.fiberG * scaleFactor).toFixed(1)),
        fdcId: usdaData.fdcId,
        confidence: item.confidence,
        isVerified: true,
      });
    } else {
      // Fallback: Conservative Heuristic Estimation for Regional/Unmatched Dishes
      // Standard mixed dish baseline: ~140 kcal / 100g, 6g P, 18g C, 5g F
      const estimatedKcal = Math.round(140 * scaleFactor);
      const estimatedProtein = Number((6.0 * scaleFactor).toFixed(1));
      const estimatedCarbs = Number((18.0 * scaleFactor).toFixed(1));
      const estimatedFat = Number((5.0 * scaleFactor).toFixed(1));

      groundedItems.push({
        name: item.foodName,
        portionGrams,
        calories: estimatedKcal,
        proteinG: estimatedProtein,
        carbsG: estimatedCarbs,
        fatG: estimatedFat,
        fiberG: 1.0,
        confidence: "unverified",
        isVerified: false,
      });
    }
  }

  // Calculate Meal Totals
  const totalCalories = groundedItems.reduce((sum, i) => sum + i.calories, 0);
  const totalProteinG = Number(
    groundedItems.reduce((sum, i) => sum + i.proteinG, 0).toFixed(1)
  );
  const totalCarbsG = Number(
    groundedItems.reduce((sum, i) => sum + i.carbsG, 0).toFixed(1)
  );
  const totalFatG = Number(
    groundedItems.reduce((sum, i) => sum + i.fatG, 0).toFixed(1)
  );

  const isFullyVerified = groundedItems.every((i) => i.isVerified);

  return {
    totalCalories,
    totalProteinG,
    totalCarbsG,
    totalFatG,
    items: groundedItems,
    isFullyVerified,
    disclaimer:
      "Nutritional estimates calculated from USDA FoodData Central reference values scaled by visual portion size. Actual values may vary based on cooking method and preparation.",
  };
}
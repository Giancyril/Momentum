// Scientific USDA Reference Database per 100g edible portion
export interface NutrientDensity {
  calories: number;    // kcal per 100g
  proteinG: number;    // g per 100g
  carbsG: number;      // g per 100g
  fatG: number;        // g per 100g
  fiberG: number;      // g per 100g
  fdcId: number;       // USDA FoodData Central ID
}

export const USDA_REFERENCE_CATALOG: Record<string, NutrientDensity> = {
  "chicken breast": { calories: 165, proteinG: 31.0, carbsG: 0.0, fatG: 3.6, fiberG: 0.0, fdcId: 171077 },
  "grilled chicken": { calories: 165, proteinG: 31.0, carbsG: 0.0, fatG: 3.6, fiberG: 0.0, fdcId: 171077 },
  "grilled chicken breast": { calories: 165, proteinG: 31.0, carbsG: 0.0, fatG: 3.6, fiberG: 0.0, fdcId: 171077 },
  "salmon": { calories: 208, proteinG: 20.4, carbsG: 0.0, fatG: 13.4, fiberG: 0.0, fdcId: 175167 },
  "grilled salmon": { calories: 208, proteinG: 20.4, carbsG: 0.0, fatG: 13.4, fiberG: 0.0, fdcId: 175167 },
  "grilled salmon fillet": { calories: 208, proteinG: 20.4, carbsG: 0.0, fatG: 13.4, fiberG: 0.0, fdcId: 175167 },
  "white rice": { calories: 130, proteinG: 2.7, carbsG: 28.2, fatG: 0.3, fiberG: 0.4, fdcId: 169756 },
  "steamed white rice": { calories: 130, proteinG: 2.7, carbsG: 28.2, fatG: 0.3, fiberG: 0.4, fdcId: 169756 },
  "brown rice": { calories: 111, proteinG: 2.6, carbsG: 23.0, fatG: 0.9, fiberG: 1.8, fdcId: 169704 },
  "cooked brown rice": { calories: 111, proteinG: 2.6, carbsG: 23.0, fatG: 0.9, fiberG: 1.8, fdcId: 169704 },
  "broccoli": { calories: 35, proteinG: 2.4, carbsG: 7.2, fatG: 0.4, fiberG: 2.6, fdcId: 170379 },
  "roasted broccoli": { calories: 45, proteinG: 2.8, carbsG: 7.5, fatG: 1.2, fiberG: 2.8, fdcId: 170379 },
  "steamed broccoli": { calories: 35, proteinG: 2.4, carbsG: 7.2, fatG: 0.4, fiberG: 2.6, fdcId: 170379 },
  "asparagus": { calories: 20, proteinG: 2.2, carbsG: 3.9, fatG: 0.1, fiberG: 2.1, fdcId: 169961 },
  "steamed asparagus": { calories: 22, proteinG: 2.4, carbsG: 4.1, fatG: 0.2, fiberG: 2.1, fdcId: 169961 },
  "avocado": { calories: 160, proteinG: 2.0, carbsG: 8.5, fatG: 14.7, fiberG: 6.7, fdcId: 171705 },
  "avocado slices": { calories: 160, proteinG: 2.0, carbsG: 8.5, fatG: 14.7, fiberG: 6.7, fdcId: 171705 },
  "egg": { calories: 143, proteinG: 12.6, carbsG: 0.7, fatG: 9.5, fiberG: 0.0, fdcId: 171287 },
  "boiled egg": { calories: 155, proteinG: 12.6, carbsG: 1.1, fatG: 10.6, fiberG: 0.0, fdcId: 173424 },
  "oatmeal": { calories: 68, proteinG: 2.4, carbsG: 12.0, fatG: 1.4, fiberG: 1.7, fdcId: 173904 },
  "cooked oatmeal": { calories: 71, proteinG: 2.5, carbsG: 12.5, fatG: 1.5, fiberG: 1.7, fdcId: 173904 },
  "blueberries": { calories: 57, proteinG: 0.7, carbsG: 14.5, fatG: 0.3, fiberG: 2.4, fdcId: 171711 },
  "fresh blueberries": { calories: 57, proteinG: 0.7, carbsG: 14.5, fatG: 0.3, fiberG: 2.4, fdcId: 171711 },
  "whey protein powder": { calories: 380, proteinG: 75.0, carbsG: 8.0, fatG: 5.0, fiberG: 0.0, fdcId: 173177 },
  "olive oil": { calories: 884, proteinG: 0.0, carbsG: 0.0, fatG: 100.0, fiberG: 0.0, fdcId: 171413 },
  "olive oil vinaigrette": { calories: 450, proteinG: 0.2, carbsG: 5.0, fatG: 48.0, fiberG: 0.0, fdcId: 171413 },
  "mixed salad greens": { calories: 17, proteinG: 1.5, carbsG: 3.3, fatG: 0.2, fiberG: 1.8, fdcId: 168434 },
  "sweet potato": { calories: 86, proteinG: 1.6, carbsG: 20.1, fatG: 0.1, fiberG: 3.0, fdcId: 168482 },
  "greek yogurt": { calories: 73, proteinG: 10.0, carbsG: 3.6, fatG: 2.0, fiberG: 0.0, fdcId: 170903 },
  "lean ground beef": { calories: 250, proteinG: 26.0, carbsG: 0.0, fatG: 15.0, fiberG: 0.0, fdcId: 174036 },
  "tofu": { calories: 76, proteinG: 8.1, carbsG: 1.9, fatG: 4.8, fiberG: 0.3, fdcId: 172448 },
};
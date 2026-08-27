import { describe, it, expect } from "vitest";
import { searchUsdaFood } from "@/lib/nutrition/usdaClient";
import { groundFoodItems } from "@/lib/nutrition/matcher";
import { VisionFoodItem } from "@/lib/ai/vision";

describe("Nutrition Database Grounding Pipeline", () => {
  it("successfully looks up standard foods in scientific USDA catalog", async () => {
    const chicken = await searchUsdaFood("grilled chicken breast");
    expect(chicken).not.toBeNull();
    expect(chicken?.calories).toBe(165);
    expect(chicken?.proteinG).toBe(31.0);
    expect(chicken?.fdcId).toBe(171077);

    const rice = await searchUsdaFood("steamed white rice");
    expect(rice).not.toBeNull();
    expect(rice?.carbsG).toBe(28.2);
  });

  it("scales macronutrients accurately by visual portion weight", async () => {
    const visionItems: VisionFoodItem[] = [
      { foodName: "grilled chicken breast", estimatedGrams: 200, confidence: "high" }, // 2x 100g
      { foodName: "steamed white rice", estimatedGrams: 150, confidence: "high" },      // 1.5x 100g
    ];

    const grounded = await groundFoodItems(visionItems);

    expect(grounded.items.length).toBe(2);
    // 200g chicken: 165*2 = 330 kcal, 31*2 = 62g protein
    expect(grounded.items[0].calories).toBe(330);
    expect(grounded.items[0].proteinG).toBe(62);
    expect(grounded.items[0].isVerified).toBe(true);

    // Total calories & protein
    expect(grounded.totalCalories).toBeGreaterThan(500);
    expect(grounded.totalProteinG).toBeGreaterThan(60);
    expect(grounded.isFullyVerified).toBe(true);
  });

  it("gracefully falls back for unknown/unmatched regional dishes and tags unverified", async () => {
    const visionItems: VisionFoodItem[] = [
      { foodName: "exotic homemade spicy stew", estimatedGrams: 250, confidence: "low" },
    ];

    const grounded = await groundFoodItems(visionItems);
    expect(grounded.items.length).toBe(1);
    expect(grounded.items[0].isVerified).toBe(false);
    expect(grounded.items[0].confidence).toBe("unverified");
    expect(grounded.isFullyVerified).toBe(false);
    expect(grounded.totalCalories).toBeGreaterThan(0);
  });
});
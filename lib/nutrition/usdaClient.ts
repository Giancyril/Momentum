import { NutrientDensity, USDA_REFERENCE_CATALOG } from "./localFoodDatabase";

const USDA_API_BASE = "https://api.nal.usda.gov/fdc/v1";

interface FdcNutrient {
  nutrientId: number;
  nutrientName: string;
  value: number;
  unitName: string;
}

interface FdcFoodItem {
  fdcId: number;
  description: string;
  foodNutrients: FdcNutrient[];
}

interface FdcSearchResponse {
  totalHits: number;
  foods: FdcFoodItem[];
}

export async function searchUsdaFood(query: string): Promise<NutrientDensity | null> {
  const normalizedQuery = query.toLowerCase().trim();

  // Fast-path: Check local scientific reference database first (<1ms)
  if (USDA_REFERENCE_CATALOG[normalizedQuery]) {
    return USDA_REFERENCE_CATALOG[normalizedQuery];
  }

  // Fallback match: Check partial keys in local catalog
  const partialMatch = Object.keys(USDA_REFERENCE_CATALOG).find(
    (k) => normalizedQuery.includes(k) || k.includes(normalizedQuery)
  );
  if (partialMatch) {
    return USDA_REFERENCE_CATALOG[partialMatch];
  }

  const apiKey = process.env.USDA_FDC_API_KEY || "DEMO_KEY";

  try {
    const url = `${USDA_API_BASE}/foods/search?query=${encodeURIComponent(
      query
    )}&dataType=Foundation,SR%20Legacy,Survey%20(FNDDS)&pageSize=3&api_key=${apiKey}`;

    const res = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(4000), // 4s timeout
    });

    if (!res.ok) {
      console.warn(`[USDA FDC] API returned ${res.status}. Falling back to heuristic estimation.`);
      return null;
    }

    const data: FdcSearchResponse = await res.json();
    if (!data.foods || data.foods.length === 0) {
      return null;
    }

    const topFood = data.foods[0];
    const nutrients = topFood.foodNutrients || [];

    // Nutrient IDs according to USDA FDC Standard:
    // Energy (kcal): 1008
    // Protein (g): 1003
    // Total Fat (g): 1004
    // Carbohydrates (g): 1005
    // Fiber (g): 1079
    const getVal = (id: number) => {
      const found = nutrients.find((n) => n.nutrientId === id);
      return found ? found.value : 0;
    };

    return {
      calories: Math.round(getVal(1008)),
      proteinG: Number(getVal(1003).toFixed(1)),
      fatG: Number(getVal(1004).toFixed(1)),
      carbsG: Number(getVal(1005).toFixed(1)),
      fiberG: Number(getVal(1079).toFixed(1)),
      fdcId: topFood.fdcId,
    };
  } catch (err: any) {
    console.warn(`[USDA FDC] Network lookup failed for "${query}":`, err.message);
    return null;
  }
}
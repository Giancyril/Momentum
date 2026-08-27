import OpenAI from "openai";

export interface MealPlanRequest {
  calorieTarget: number;
  proteinTargetG: number;
  carbsTargetG: number;
  fatTargetG: number;
  dietaryPreferences: string[];
  planType: "day" | "week";
  numberOfDays: number;
}

export interface PlannedMealItem {
  dayNumber: number;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  name: string;
  description: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  ingredients: string[];
  portionNote: string;
}

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateMealPlan(req: MealPlanRequest): Promise<PlannedMealItem[]> {
  if (!process.env.OPENAI_API_KEY) {
    return getMockMealPlan(req);
  }

  const daysLabel = req.planType === "day" ? "1 day" : `${req.numberOfDays} days`;

  const prompt = `You are a registered sports dietitian generating a ${daysLabel} meal plan.

TARGETS PER DAY:
- Calories: ${req.calorieTarget} kcal
- Protein: ${req.proteinTargetG}g
- Carbs: ${req.carbsTargetG}g
- Fat: ${req.fatTargetG}g

DIETARY PREFERENCES: ${req.dietaryPreferences.length > 0 ? req.dietaryPreferences.join(", ") : "none"}

RULES:
1. Generate ${req.numberOfDays} day(s) of meals (breakfast, lunch, dinner, 1 snack per day)
2. Each day must hit within ±50 kcal of the calorie target
3. Protein must be within ±10g of target
4. Use whole, minimally-processed foods
5. Include specific portion sizes in portionNote (e.g. "150g chicken breast")
6. Keep meals practical and easy to prepare

Respond with ONLY a valid JSON array. No markdown, no explanation.
Schema for each item:
{
  "dayNumber": number,
  "mealType": "breakfast"|"lunch"|"dinner"|"snack",
  "name": string,
  "description": string (1 sentence),
  "calories": number,
  "proteinG": number,
  "carbsG": number,
  "fatG": number,
  "ingredients": string[],
  "portionNote": string
}`;

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
    temperature: 0.4,
  });

  const raw = response.choices[0].message.content ?? "{}";
  const parsed = JSON.parse(raw);

  // Support both { meals: [...] } and direct array
  const items: PlannedMealItem[] = Array.isArray(parsed) ? parsed : (parsed.meals ?? []);
  return items;
}

function getMockMealPlan(req: MealPlanRequest): PlannedMealItem[] {
  const days = req.numberOfDays;
  const items: PlannedMealItem[] = [];
  for (let d = 1; d <= days; d++) {
    items.push(
      { dayNumber: d, mealType: "breakfast", name: "Greek Yogurt & Oat Bowl", description: "High-protein breakfast with slow-release carbs.", calories: Math.round(req.calorieTarget * 0.25), proteinG: Math.round(req.proteinTargetG * 0.25), carbsG: Math.round(req.carbsTargetG * 0.28), fatG: Math.round(req.fatTargetG * 0.2), ingredients: ["150g Greek yogurt (0%)", "60g rolled oats", "1 tbsp honey", "100g mixed berries"], portionNote: "150g yogurt + 60g oats dry weight" },
      { dayNumber: d, mealType: "lunch", name: "Chicken Rice & Broccoli", description: "Lean protein with complex carbs and micronutrients.", calories: Math.round(req.calorieTarget * 0.32), proteinG: Math.round(req.proteinTargetG * 0.35), carbsG: Math.round(req.carbsTargetG * 0.35), fatG: Math.round(req.fatTargetG * 0.25), ingredients: ["180g chicken breast", "80g basmati rice (dry)", "200g broccoli", "1 tsp olive oil", "seasoning"], portionNote: "180g cooked chicken, 80g rice dry" },
      { dayNumber: d, mealType: "snack", name: "Cottage Cheese & Almonds", description: "Casein protein and healthy fats for sustained energy.", calories: Math.round(req.calorieTarget * 0.12), proteinG: Math.round(req.proteinTargetG * 0.15), carbsG: Math.round(req.carbsTargetG * 0.07), fatG: Math.round(req.fatTargetG * 0.15), ingredients: ["120g cottage cheese", "20g almonds"], portionNote: "120g cottage cheese, 20g almonds" },
      { dayNumber: d, mealType: "dinner", name: "Salmon with Sweet Potato & Asparagus", description: "Omega-3 rich dinner with complex carbs and green veg.", calories: Math.round(req.calorieTarget * 0.31), proteinG: Math.round(req.proteinTargetG * 0.25), carbsG: Math.round(req.carbsTargetG * 0.3), fatG: Math.round(req.fatTargetG * 0.4), ingredients: ["150g salmon fillet", "200g sweet potato", "150g asparagus", "1 tsp olive oil", "lemon, dill"], portionNote: "150g salmon, 200g sweet potato" }
    );
  }
  return items;
}
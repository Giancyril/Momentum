import { NextRequest, NextResponse } from "next/server";
import { generateMealPlan, MealPlanRequest } from "@/lib/ai/mealPlanPrompts";
import { normalizeMealPlan, scorePlanAccuracy } from "@/lib/nutrition/mealPlanNormalizer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      calorieTarget = 2200,
      proteinTargetG = 150,
      carbsTargetG = 250,
      fatTargetG = 70,
      dietaryPreferences = [],
      planType = "day",
    } = body;

    const numberOfDays = planType === "week" ? 7 : 1;

    const planReq: MealPlanRequest = {
      calorieTarget,
      proteinTargetG,
      carbsTargetG,
      fatTargetG,
      dietaryPreferences,
      planType,
      numberOfDays,
    };

    const rawItems = await generateMealPlan(planReq);
    const days = normalizeMealPlan(rawItems, numberOfDays);
    const accuracyScore = scorePlanAccuracy(days, calorieTarget, proteinTargetG);

    return NextResponse.json({
      days,
      accuracyScore,
      planType,
      targets: { calorieTarget, proteinTargetG, carbsTargetG, fatTargetG },
    });
  } catch (err: any) {
    console.error("[MealPlan] Generation error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
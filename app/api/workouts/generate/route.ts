import { NextRequest, NextResponse } from "next/server";
import { generateAIPersonalizedWorkout, WorkoutGenerationParams } from "@/lib/ai/workoutPrompts";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body: WorkoutGenerationParams = await req.json();

    if (!body.goal || !body.experienceLevel || !body.equipment || !body.daysPerWeek) {
      return NextResponse.json(
        { error: "Missing required parameters: goal, experienceLevel, equipment, daysPerWeek." },
        { status: 400 }
      );
    }

    const plan = await generateAIPersonalizedWorkout(body);

    return NextResponse.json({
      plan,
      disclaimer:
        "This workout plan is an AI-generated fitness program based on sports science principles. It is not medical or physical therapy advice. Consult your physician before beginning any new exercise routine.",
    });
  } catch (error: any) {
    console.error("[/api/workouts/generate] Error:", error);
    return NextResponse.json(
      { error: "Failed to generate workout plan: " + (error.message || "Unknown error") },
      { status: 500 }
    );
  }
}
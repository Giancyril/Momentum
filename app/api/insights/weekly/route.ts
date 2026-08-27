import { NextRequest, NextResponse } from "next/server";
import {
  generateGroundedWeeklySummary,
  WeeklyAggregatedMetrics,
} from "@/lib/ai/weeklyInsightsGenerator";

export const maxDuration = 60;

export async function GET(req: NextRequest) {
  try {
    // In production with Supabase, queries meal_logs, workout_sessions, and habit_logs from the past 7 days
    const mockAggregated: WeeklyAggregatedMetrics = {
      weekStartDate: "2026-08-21",
      workoutsCompleted: 5,
      workoutGoal: 5,
      avgCaloriesPerDay: 2370,
      avgProteinG: 158,
      avgSleepHours: 7.4,
      avgWaterMl: 2650,
      weightDeltaKg: -0.6,
    };

    const insights = await generateGroundedWeeklySummary(mockAggregated);

    return NextResponse.json({
      success: true,
      insights,
    });
  } catch (error: any) {
    console.error("[/api/insights/weekly] Error:", error);
    return NextResponse.json(
      { error: "Failed to generate weekly insights: " + error.message },
      { status: 500 }
    );
  }
}
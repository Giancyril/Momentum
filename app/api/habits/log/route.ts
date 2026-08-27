import { NextRequest, NextResponse } from "next/server";
import { HabitLog } from "@/types/habits";

// In-memory demo store for rapid testing and session continuity
let DEMO_HABIT_LOGS: HabitLog[] = [
  { userId: "demo_user", logDate: "2026-08-21", waterMl: 2500, sleepHours: 7.5, weightKg: 78.4, workoutCompleted: true, customHabits: {} },
  { userId: "demo_user", logDate: "2026-08-22", waterMl: 2750, sleepHours: 8.0, weightKg: 78.3, workoutCompleted: true, customHabits: {} },
  { userId: "demo_user", logDate: "2026-08-23", waterMl: 2200, sleepHours: 6.5, weightKg: 78.5, workoutCompleted: false, customHabits: {} },
  { userId: "demo_user", logDate: "2026-08-24", waterMl: 3000, sleepHours: 7.5, weightKg: 78.2, workoutCompleted: true, customHabits: {} },
  { userId: "demo_user", logDate: "2026-08-25", waterMl: 2800, sleepHours: 7.0, weightKg: 78.0, workoutCompleted: true, customHabits: {} },
  { userId: "demo_user", logDate: "2026-08-26", waterMl: 3200, sleepHours: 8.5, weightKg: 77.9, workoutCompleted: true, customHabits: {} },
  { userId: "demo_user", logDate: "2026-08-27", waterMl: 2000, sleepHours: 7.5, weightKg: 77.8, workoutCompleted: true, customHabits: {} },
];

export async function GET(req: NextRequest) {
  return NextResponse.json({
    logs: DEMO_HABIT_LOGS,
    currentStreak: 5,
    todayLog: DEMO_HABIT_LOGS[DEMO_HABIT_LOGS.length - 1],
  });
}

export async function POST(req: NextRequest) {
  try {
    const body: Partial<HabitLog> = await req.json();
    const todayStr = new Date().toISOString().split("T")[0];

    const existingIdx = DEMO_HABIT_LOGS.findIndex((l) => l.logDate === todayStr);

    const updatedLog: HabitLog = {
      userId: body.userId || "demo_user",
      logDate: todayStr,
      waterMl: body.waterMl ?? 0,
      sleepHours: body.sleepHours ?? 7.0,
      weightKg: body.weightKg,
      workoutCompleted: body.workoutCompleted ?? false,
      customHabits: body.customHabits ?? {},
    };

    if (existingIdx >= 0) {
      DEMO_HABIT_LOGS[existingIdx] = updatedLog;
    } else {
      DEMO_HABIT_LOGS.push(updatedLog);
    }

    return NextResponse.json({
      success: true,
      log: updatedLog,
      message: "Daily habit entry updated successfully.",
    });
  } catch (error: any) {
    console.error("[/api/habits/log] Error:", error);
    return NextResponse.json(
      { error: "Failed to log daily habits: " + error.message },
      { status: 500 }
    );
  }
}
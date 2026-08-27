import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { calculateXpForWorkout } from "@/lib/gamification/xpEngine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      exerciseName,
      repsCompleted,
      setsCompleted = 1,
      formAccuracyScore,
      commonFormFlags = [],
      workoutPlanId = null,
    } = body;

    if (!exerciseName || repsCompleted === undefined) {
      return NextResponse.json(
        { error: "exerciseName and repsCompleted are required" },
        { status: 400 }
      );
    }

    const xpEarned = calculateXpForWorkout(repsCompleted, formAccuracyScore);

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Return success echo for demo athlete session
      return NextResponse.json({
        success: true,
        xpAwarded: xpEarned,
        session: {
          id: "demo-" + Date.now(),
          exerciseName,
          repsCompleted,
          setsCompleted,
          formAccuracyScore,
          commonFormFlags,
          completedAt: new Date().toISOString(),
        },
        message: `Session saved! +${xpEarned} XP awarded.`,
      });
    }

    // Insert workout session
    const { data: sessionData, error: sessionError } = await supabase
      .from("workout_sessions")
      .insert({
        user_id: user.id,
        workout_plan_id: workoutPlanId,
        exercise_name: exerciseName,
        reps_completed: repsCompleted,
        sets_completed: setsCompleted,
        form_accuracy_score: formAccuracyScore,
        common_form_flags: commonFormFlags,
      })
      .select()
      .single();

    if (sessionError) {
      return NextResponse.json({ error: sessionError.message }, { status: 400 });
    }

    // Update user XP
    const { data: currentXp } = await supabase
      .from("user_xp")
      .select("total_xp")
      .eq("user_id", user.id)
      .maybeSingle();

    const nextTotalXp = (currentXp?.total_xp || 0) + xpEarned;
    await supabase.from("user_xp").upsert({
      user_id: user.id,
      total_xp: nextTotalXp,
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      xpAwarded: xpEarned,
      session: sessionData,
      message: `Session saved! +${xpEarned} XP awarded.`,
    });
  } catch (err: any) {
    console.error("Failed to save workout session:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
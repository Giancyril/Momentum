import { NextRequest, NextResponse } from "next/server";
import { DEMO_ANALYTICS_DATA, AnalyticsSummaryPayload } from "@/lib/analytics/aggregator";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // If authenticated, we can dynamically pull sessions/habits or fallback gracefully
    if (!user) {
      return NextResponse.json(DEMO_ANALYTICS_DATA);
    }

    // Attempt to pull user sessions
    const { data: sessions } = await supabase
      .from("workout_sessions")
      .select("*")
      .eq("user_id", user.id)
      .order("completed_at", { ascending: true });

    if (!sessions || sessions.length === 0) {
      return NextResponse.json(DEMO_ANALYTICS_DATA);
    }

    // Dynamic stats computation
    const totalReps = sessions.reduce((s, row) => s + (row.reps_completed || 0), 0);
    const avgForm = Number(
      (
        sessions.reduce((s, row) => s + (row.form_accuracy_score || 90), 0) /
        (sessions.length || 1)
      ).toFixed(1)
    );

    const payload: AnalyticsSummaryPayload = {
      ...DEMO_ANALYTICS_DATA,
      summaryStats: {
        ...DEMO_ANALYTICS_DATA.summaryStats,
        totalRepsCompleted: totalReps || DEMO_ANALYTICS_DATA.summaryStats.totalRepsCompleted,
        averageFormScore: avgForm || DEMO_ANALYTICS_DATA.summaryStats.averageFormScore,
      },
    };

    return NextResponse.json(payload);
  } catch (err: any) {
    return NextResponse.json(DEMO_ANALYTICS_DATA);
  }
}
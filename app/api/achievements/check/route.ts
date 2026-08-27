import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { calculateLevelFromXp } from "@/lib/gamification/xpEngine";
import { evaluateEligibleBadges } from "@/lib/gamification/achievementEvaluator";
import { BADGE_REGISTRY, UserAchievement, UserXPStatus } from "@/types/gamification";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Default telemetry snapshot for demo / active athlete
    let totalXp = 3850; // Level 5 Athlete demo baseline
    let streakDays = 5;
    let totalWorkouts = 12;
    let totalReps = 148;
    let highestForm = 96;
    let mealCount = 7;

    const unlockedBadgeIds = ["first_workout", "streak_3_days", "perfect_form_squat", "reps_100_club", "meal_scan_5"];

    if (user) {
      // Pull actual user_xp
      const { data: xpData } = await supabase
        .from("user_xp")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (xpData) {
        totalXp = xpData.total_xp || 0;
      }

      // Pull actual achievements
      const { data: achData } = await supabase
        .from("achievements")
        .select("*")
        .eq("user_id", user.id);

      if (achData && achData.length > 0) {
        unlockedBadgeIds.length = 0;
        achData.forEach((a) => unlockedBadgeIds.push(a.badge_id));
      }
    }

    const levelInfo = calculateLevelFromXp(totalXp);
    const range = levelInfo.maxXp - levelInfo.minXp || 1;
    const currentProgress = Math.max(0, totalXp - levelInfo.minXp);
    const progressPct = Math.min(100, Math.round((currentProgress / range) * 100));

    const { allUnlocked } = evaluateEligibleBadges(
      {
        streakDays,
        totalWorkoutsCompleted: totalWorkouts,
        totalRepsTracked: totalReps,
        highestFormScore: highestForm,
        mealsLoggedCount: mealCount,
      },
      unlockedBadgeIds
    );

    const unlockedBadges: UserAchievement[] = allUnlocked.map((b) => ({
      badgeId: b.id,
      badgeName: b.name,
      badgeDescription: b.description,
      xpAwarded: b.xpAward,
      unlockedAt: "2026-08-25",
    }));

    const status: UserXPStatus = {
      totalXp,
      level: levelInfo.level,
      levelTitle: levelInfo.title,
      currentLevelBaseXp: levelInfo.minXp,
      nextLevelXp: levelInfo.maxXp,
      progressPct,
      unlockedBadges,
      availableBadges: BADGE_REGISTRY,
    };

    return NextResponse.json(status);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
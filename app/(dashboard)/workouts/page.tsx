"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Dumbbell, Plus, Sparkles, Activity } from "lucide-react";
import { WorkoutPlanView } from "@/components/workouts/WorkoutPlanView";
import { generateFallbackWorkoutPlan } from "@/lib/ai/workoutPrompts";
import { WorkoutPlan } from "@/types/workout";

export default function WorkoutsPage() {
  // Demo starter plan so user immediately sees rich interactive Fitbod-style workout view
  const [activePlan, setActivePlan] = useState<WorkoutPlan | null>(() =>
    generateFallbackWorkoutPlan({
      goal: "hypertrophy",
      experienceLevel: "intermediate",
      equipment: "full_gym",
      daysPerWeek: 4,
    })
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Workout Programs</h1>
          <p className="text-sm text-slate-muted mt-1">
            Personalized periodized training with real-time camera form guidance
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/workouts/live"
            className="btn-ghost text-xs px-4 py-2.5"
          >
            <Activity className="h-4 w-4" /> Live Camera Check
          </Link>
          <Link
            href="/workouts/generate"
            className="btn-volt text-xs px-4 py-2.5"
          >
            <Plus className="h-4 w-4" /> Build New Plan
          </Link>
        </div>
      </div>

      {activePlan ? (
        <WorkoutPlanView plan={activePlan} />
      ) : (
        <div className="card p-12 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-volt/10 text-volt">
            <Dumbbell className="h-6 w-6" />
          </div>
          <div>
            <p className="font-bold text-white">No active workout plan</p>
            <p className="text-sm text-slate-muted mt-1">
              Generate a personalized multi-week program tailored to your goals and equipment.
            </p>
          </div>
          <Link
            href="/workouts/generate"
            className="btn-volt inline-flex justify-center px-5 py-2.5 text-sm"
          >
            <Sparkles className="h-4 w-4" /> Generate My Plan
          </Link>
        </div>
      )}
    </div>
  );
}
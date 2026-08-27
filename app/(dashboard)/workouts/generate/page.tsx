"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Dumbbell } from "lucide-react";
import { WorkoutPlanGeneratorForm } from "@/components/workouts/WorkoutPlanGeneratorForm";
import { WorkoutPlanView } from "@/components/workouts/WorkoutPlanView";
import { WorkoutPlan } from "@/types/workout";

export default function GenerateWorkoutPage() {
  const [generatedPlan, setGeneratedPlan] = useState<WorkoutPlan | null>(null);

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between">
        <Link
          href="/workouts"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-muted hover:text-white transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Workouts
        </Link>
        <span className="metric-chip">AI Workout Planner</span>
      </div>

      <div>
        <h1 className="text-3xl font-black tracking-tight">
          {generatedPlan ? "Your Custom Program" : "Build Your Workout Plan"}
        </h1>
        <p className="text-sm text-slate-muted mt-1">
          {generatedPlan
            ? "Review your 4-week periodized schedule below and start your training."
            : "Personalized multi-week progressive training program tailored to your goals and equipment."}
        </p>
      </div>

      {!generatedPlan ? (
        <WorkoutPlanGeneratorForm onPlanGenerated={setGeneratedPlan} />
      ) : (
        <WorkoutPlanView
          plan={generatedPlan}
          onResetPlan={() => setGeneratedPlan(null)}
        />
      )}
    </div>
  );
}
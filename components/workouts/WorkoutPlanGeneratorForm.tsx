"use client";

import React, { useState } from "react";
import { Dumbbell, Sparkles, Shield, ArrowRight, AlertCircle } from "lucide-react";
import { FitnessGoal, ExperienceLevel, EquipmentType, WorkoutPlan } from "@/types/workout";

interface WorkoutPlanGeneratorFormProps {
  onPlanGenerated: (plan: WorkoutPlan) => void;
}

export function WorkoutPlanGeneratorForm({ onPlanGenerated }: WorkoutPlanGeneratorFormProps) {
  const [goal, setGoal] = useState<FitnessGoal>("hypertrophy");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>("intermediate");
  const [equipment, setEquipment] = useState<EquipmentType>("full_gym");
  const [daysPerWeek, setDaysPerWeek] = useState<number>(4);
  const [limitations, setLimitations] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/workouts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal,
          experienceLevel,
          equipment,
          daysPerWeek,
          limitations: limitations.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate workout plan");
      }

      onPlanGenerated(data.plan);
    } catch (err: any) {
      setError(err.message || "Failed to create workout plan");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 card p-6 sm:p-8 animate-fade-in">
      {/* 1. Primary Goal */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          1. Primary Fitness Goal
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: "hypertrophy", label: "Muscle Growth", desc: "Max size & strength" },
            { id: "fat_loss", label: "Fat Loss", desc: "Lean metabolic burn" },
            { id: "endurance", label: "Endurance", desc: "Stamina & conditioning" },
            { id: "general_health", label: "Mobility & Health", desc: "Functional longevity" },
          ].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGoal(g.id as FitnessGoal)}
              className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                goal === g.id
                  ? "border-volt bg-volt/10 text-white"
                  : "border-obsidian-border bg-obsidian text-slate-muted hover:border-slate-muted"
              }`}
            >
              <div className={`font-bold text-xs ${goal === g.id ? "text-volt" : "text-white"}`}>
                {g.label}
              </div>
              <div className="text-[10px] text-slate-muted mt-0.5">{g.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Experience Level */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          2. Training Experience Level
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: "beginner", label: "Beginner", desc: "< 1 year lifting" },
            { id: "intermediate", label: "Intermediate", desc: "1 - 3 years consistent" },
            { id: "advanced", label: "Advanced", desc: "3+ years structured" },
          ].map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setExperienceLevel(lvl.id as ExperienceLevel)}
              className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                experienceLevel === lvl.id
                  ? "border-volt bg-volt/10 text-white"
                  : "border-obsidian-border bg-obsidian text-slate-muted hover:border-slate-muted"
              }`}
            >
              <div className={`font-bold text-xs ${experienceLevel === lvl.id ? "text-volt" : "text-white"}`}>
                {lvl.label}
              </div>
              <div className="text-[10px] text-slate-muted mt-0.5">{lvl.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Available Equipment */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          3. Available Equipment
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: "full_gym", label: "Full Commercial Gym", desc: "Barbells, cables, machines" },
            { id: "dumbbells_only", label: "Dumbbells & Bench", desc: "Home gym setup" },
            { id: "bodyweight_only", label: "Bodyweight Only", desc: "Calisthenics & floor" },
            { id: "resistance_bands", label: "Resistance Bands", desc: "Travel & light bands" },
          ].map((eq) => (
            <button
              key={eq.id}
              type="button"
              onClick={() => setEquipment(eq.id as EquipmentType)}
              className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                equipment === eq.id
                  ? "border-volt bg-volt/10 text-white"
                  : "border-obsidian-border bg-obsidian text-slate-muted hover:border-slate-muted"
              }`}
            >
              <div className={`font-bold text-xs ${equipment === eq.id ? "text-volt" : "text-white"}`}>
                {eq.label}
              </div>
              <div className="text-[10px] text-slate-muted mt-0.5">{eq.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Days per Week */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          4. Training Frequency (Days per Week)
        </label>
        <div className="flex items-center gap-2">
          {[2, 3, 4, 5, 6].map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => setDaysPerWeek(days)}
              className={`flex-1 rounded-2xl py-3 text-center border font-black text-sm transition cursor-pointer ${
                daysPerWeek === days
                  ? "border-volt bg-volt text-obsidian shadow-2xs"
                  : "border-obsidian-border bg-obsidian text-slate-muted hover:text-white hover:border-slate-muted"
              }`}
            >
              {days} Days
            </button>
          ))}
        </div>
      </div>

      {/* 5. Injuries or Limitations */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          5. Injuries or Movement Limitations (Optional)
        </label>
        <input
          type="text"
          value={limitations}
          onChange={(e) => setLimitations(e.target.value)}
          placeholder="e.g. Mild lower back sensitivity, avoid overhead shoulder press"
          className="w-full rounded-2xl border border-obsidian-border bg-obsidian px-4 py-3 text-sm text-white placeholder-slate-muted outline-none focus:border-volt transition"
        />
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-coral-alert/30 bg-coral-alert/10 p-4 text-xs text-coral-alert">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-volt w-full justify-center py-4 text-sm font-black disabled:opacity-50"
      >
        {isLoading ? (
          <>
            <Sparkles className="h-4 w-4 animate-spin" /> Generating 4-Week Periodized Plan...
          </>
        ) : (
          <>
            <Dumbbell className="h-4 w-4" /> Generate Personalized Program
            <ArrowRight className="h-4 w-4 ml-1" />
          </>
        )}
      </button>
    </form>
  );
}
"use client";

import React, { useState } from "react";
import {
  Flame,
  Droplet,
  Moon,
  Scale,
  Dumbbell,
  Plus,
  Check,
  Zap,
  TrendingDown,
} from "lucide-react";
import { HabitLog } from "@/types/habits";

interface HabitStreakWidgetProps {
  initialLog: HabitLog;
  currentStreak: number;
  onUpdate: (updated: HabitLog) => void;
}

export function HabitStreakWidget({
  initialLog,
  currentStreak,
  onUpdate,
}: HabitStreakWidgetProps) {
  const [waterMl, setWaterMl] = useState<number>(initialLog.waterMl || 0);
  const [sleepHours, setSleepHours] = useState<number>(initialLog.sleepHours || 7.0);
  const [weightKg, setWeightKg] = useState<string>(
    initialLog.weightKg ? String(initialLog.weightKg) : "77.8"
  );
  const [workoutCompleted, setWorkoutCompleted] = useState<boolean>(
    initialLog.workoutCompleted || false
  );
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const waterTargetMl = 3000;
  const waterPct = Math.min(100, Math.round((waterMl / waterTargetMl) * 100));

  const addWater = (amount: number) => {
    const next = waterMl + amount;
    setWaterMl(next);
    triggerAutoSave({ waterMl: next });
  };

  const toggleWorkout = () => {
    const next = !workoutCompleted;
    setWorkoutCompleted(next);
    triggerAutoSave({ workoutCompleted: next });
  };

  const triggerAutoSave = async (overrides: Partial<HabitLog> = {}) => {
    setIsSaving(true);
    const payload: Partial<HabitLog> = {
      waterMl,
      sleepHours,
      weightKg: weightKg ? parseFloat(weightKg) : undefined,
      workoutCompleted,
      ...overrides,
    };

    try {
      const res = await fetch("/api/habits/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        onUpdate(data.log);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
      }
    } catch (err) {
      console.error("Auto-save habits failed:", err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Streak Top Banner */}
      <div className="card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-volt/30 bg-volt/5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-volt text-obsidian shadow-volt-glow shrink-0">
            <Flame className="h-8 w-8 fill-obsidian stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-volt">
                Consistency Streak
              </span>
              {saveSuccess && (
                <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="h-3 w-3" /> Synced
                </span>
              )}
            </div>
            <h2 className="text-2xl font-black text-white">
              {currentStreak} Days Consistent! 🔥
            </h2>
            <p className="text-xs text-slate-muted">
              You’ve hit your daily fitness targets 5 out of the last 7 days.
            </p>
          </div>
        </div>

        <button
          onClick={toggleWorkout}
          className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-black transition cursor-pointer shrink-0 border ${
            workoutCompleted
              ? "border-volt bg-volt text-obsidian shadow-2xs"
              : "border-obsidian-border bg-obsidian text-slate-muted hover:text-white"
          }`}
        >
          <Dumbbell className="h-4 w-4" />
          <span>{workoutCompleted ? "Workout Done Today ✓" : "Mark Workout Complete"}</span>
        </button>
      </div>

      {/* Grid of Daily Habit Trackers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Water Intake */}
        <div className="card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-metric">
              <Droplet className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Hydration</span>
            </div>
            <span className="text-xs font-bold text-white">
              {waterMl} / {waterTargetMl} ml
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="h-2 w-full rounded-full bg-obsidian overflow-hidden">
              <div
                style={{ width: `${waterPct}%` }}
                className="bg-cyan-metric h-full transition-all duration-300"
              />
            </div>
            <div className="text-[10px] text-slate-muted text-right">{waterPct}% of daily goal</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => addWater(250)}
              className="btn-ghost flex-1 justify-center text-xs py-2"
            >
              <Plus className="h-3 w-3" /> 250ml
            </button>
            <button
              onClick={() => addWater(500)}
              className="btn-ghost flex-1 justify-center text-xs py-2"
            >
              <Plus className="h-3 w-3" /> 500ml
            </button>
          </div>
        </div>

        {/* 2. Sleep Tracking */}
        <div className="card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-volt">
              <Moon className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Sleep & Rest</span>
            </div>
            <span className="text-xs font-bold text-white">{sleepHours} Hours</span>
          </div>

          <div className="space-y-2">
            <input
              type="range"
              min="4"
              max="12"
              step="0.5"
              value={sleepHours}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setSleepHours(val);
                triggerAutoSave({ sleepHours: val });
              }}
              className="w-full accent-[#CCFF00] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-muted">
              <span>4h (Low)</span>
              <span className="text-volt font-bold">8h (Optimal)</span>
              <span>12h</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-muted">
            {sleepHours >= 7.5 ? "✓ Optimal recovery zone" : "⚠️ Aim for 7.5+ hours tonight"}
          </div>
        </div>

        {/* 3. Bodyweight Tracker */}
        <div className="card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-400">
              <Scale className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Bodyweight</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-0.5">
              <TrendingDown className="h-3 w-3" /> -0.6kg (7d)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="number"
              step="0.1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              onBlur={() => triggerAutoSave()}
              placeholder="78.0"
              className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3 py-2 text-sm font-black text-white outline-none focus:border-volt transition"
            />
            <span className="text-xs font-bold text-slate-muted">kg</span>
          </div>

          <p className="text-[10px] text-slate-muted">
            Logged daily upon waking for most accurate trend analysis.
          </p>
        </div>
      </div>
    </div>
  );
}
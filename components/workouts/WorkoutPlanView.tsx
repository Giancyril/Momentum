"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Dumbbell, Calendar, Clock, RotateCcw, Activity, Shield, CheckCircle2 } from "lucide-react";
import { WorkoutPlan } from "@/types/workout";
import { ExerciseCard } from "./ExerciseCard";
import { SafetyDisclaimerBanner } from "./SafetyDisclaimerBanner";

interface WorkoutPlanViewProps {
  plan: WorkoutPlan;
  onResetPlan?: () => void;
}

export function WorkoutPlanView({ plan, onResetPlan }: WorkoutPlanViewProps) {
  const [selectedWeekIndex, setSelectedWeekIndex] = useState(0);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const currentWeek = plan.schedule[selectedWeekIndex] || plan.schedule[0];
  const currentDay = currentWeek?.days[selectedDayIndex] || currentWeek?.days[0];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Plan Header */}
      <div className="card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-volt">
              Active Program
            </span>
            <span className="text-xs text-slate-muted">•</span>
            <span className="text-xs text-cyan-metric font-semibold capitalize">
              {plan.goal} ({plan.experienceLevel})
            </span>
          </div>
          <h2 className="text-2xl font-black text-white">{plan.title}</h2>
          <p className="text-xs text-slate-muted">
            {plan.durationWeeks}-Week Periodized Progression • {currentWeek?.days.length || 0} training days/week
          </p>
        </div>

        {onResetPlan && (
          <button
            onClick={onResetPlan}
            className="btn-ghost text-xs px-4 py-2.5 shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Generate New Plan
          </button>
        )}
      </div>

      {/* Week Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {plan.schedule.map((week, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedWeekIndex(idx);
              setSelectedDayIndex(0);
            }}
            className={`rounded-2xl px-5 py-3 text-xs font-black transition cursor-pointer shrink-0 border ${
              selectedWeekIndex === idx
                ? "border-volt bg-volt text-obsidian shadow-2xs"
                : "border-obsidian-border bg-obsidian-card text-slate-muted hover:text-white"
            }`}
          >
            Week {week.week}
          </button>
        ))}
      </div>

      {/* Week Theme Banner */}
      <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4 flex items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-muted">
            Current Phase Focus
          </div>
          <div className="text-sm font-bold text-white mt-0.5">{currentWeek?.theme}</div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-cyan-metric font-bold">
          <Clock className="h-3.5 w-3.5" />
          <span>~{currentDay?.estimatedDurationMin || 45} mins / session</span>
        </div>
      </div>

      {/* Day Selector Pills */}
      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          Select Workout Day
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {currentWeek?.days.map((day, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDayIndex(idx)}
              className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                selectedDayIndex === idx
                  ? "border-volt bg-volt/10 text-white"
                  : "border-obsidian-border bg-obsidian-card text-slate-muted hover:border-slate-muted"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-black ${selectedDayIndex === idx ? "text-volt" : "text-white"}`}>
                  Day {day.day}
                </span>
                <span className="text-[10px] text-slate-muted">
                  {day.exercises.length} Exercises
                </span>
              </div>
              <div className="text-xs font-bold text-white mt-1 truncate">
                {day.focus}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Exercise Cards List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted">
            Day {currentDay?.day} Exercises ({currentDay?.focus})
          </h3>
          <span className="text-xs text-slate-muted font-medium">
            Tap sets to mark complete
          </span>
        </div>

        <div className="space-y-3">
          {currentDay?.exercises.map((exercise, idx) => (
            <ExerciseCard
              key={idx}
              exercise={exercise}
              exerciseIndex={idx}
            />
          ))}
        </div>
      </div>

      {/* Safety Disclaimer */}
      <SafetyDisclaimerBanner customNote={plan.safetyNote} />
    </div>
  );
}
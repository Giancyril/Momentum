"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Dumbbell, Activity, Check, Info, Clock, ChevronRight } from "lucide-react";
import { Exercise } from "@/types/workout";

interface ExerciseCardProps {
  exercise: Exercise;
  exerciseIndex: number;
}

export function ExerciseCard({ exercise, exerciseIndex }: ExerciseCardProps) {
  const [completedSets, setCompletedSets] = useState<number[]>([]);

  const toggleSet = (setNumber: number) => {
    if (completedSets.includes(setNumber)) {
      setCompletedSets(completedSets.filter((s) => s !== setNumber));
    } else {
      setCompletedSets([...completedSets, setNumber]);
    }
  };

  return (
    <div className="card p-5 space-y-4 hover:border-obsidian-hover transition">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-obsidian border border-obsidian-border text-volt font-black text-sm">
            {exerciseIndex + 1}
          </div>
          <div>
            <h4 className="font-bold text-base text-white">{exercise.name}</h4>
            <div className="flex items-center gap-2 flex-wrap mt-1">
              {exercise.muscleGroups.map((muscle, idx) => (
                <span
                  key={idx}
                  className="rounded-full bg-obsidian border border-obsidian-border px-2 py-0.5 text-[10px] font-semibold text-slate-muted"
                >
                  {muscle}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Live Camera Check Trigger if supported */}
        {exercise.poseTrackingSupported && (
          <Link
            href={`/workouts/live?exercise=${encodeURIComponent(exercise.name)}`}
            className="flex items-center gap-1.5 rounded-full bg-volt/10 border border-volt/30 px-3 py-1.5 text-xs font-bold text-volt hover:bg-volt hover:text-obsidian transition shrink-0 cursor-pointer shadow-2xs"
            title="Open camera for live rep counting and joint angle feedback"
          >
            <Activity className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Live Form Check</span>
          </Link>
        )}
      </div>

      {/* Target Stats: Sets / Reps / Rest */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl bg-obsidian p-3 text-center border border-obsidian-border">
        <div>
          <div className="text-[10px] uppercase font-bold text-slate-muted">Target Sets</div>
          <div className="text-sm font-black text-white mt-0.5">{exercise.sets} Sets</div>
        </div>
        <div className="border-x border-obsidian-border">
          <div className="text-[10px] uppercase font-bold text-slate-muted">Reps / Time</div>
          <div className="text-sm font-black text-volt mt-0.5">{exercise.reps}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase font-bold text-slate-muted">Rest</div>
          <div className="text-sm font-black text-cyan-metric mt-0.5">{exercise.restSeconds}s</div>
        </div>
      </div>

      {/* Interactive Set Checklist */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-muted">
          Log Working Sets:
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {Array.from({ length: exercise.sets }).map((_, idx) => {
            const setNum = idx + 1;
            const isDone = completedSets.includes(setNum);
            return (
              <button
                key={setNum}
                type="button"
                onClick={() => toggleSet(setNum)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  isDone
                    ? "border-volt bg-volt text-obsidian shadow-2xs"
                    : "border-obsidian-border bg-obsidian text-slate-muted hover:text-white hover:border-slate-muted"
                }`}
              >
                {isDone ? <Check className="h-3 w-3" /> : null}
                <span>Set {setNum}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Coaching Cues */}
      {exercise.cues && (
        <div className="rounded-xl border border-obsidian-border bg-obsidian-hover/50 p-3 flex items-start gap-2.5 text-xs text-slate-muted">
          <Info className="h-4 w-4 text-cyan-metric shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white">Technique Cue: </span>
            {exercise.cues}
          </div>
        </div>
      )}
    </div>
  );
}
"use client";

import React from "react";
import { Camera, Sun, UserCheck, Check, AlertCircle } from "lucide-react";

interface CameraPositionGuideProps {
  onDismiss: () => void;
  exerciseName: string;
}

export function CameraPositionGuide({ onDismiss, exerciseName }: CameraPositionGuideProps) {
  return (
    <div className="card p-6 sm:p-8 space-y-6 border-volt/30 bg-obsidian-card animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-volt/10 text-volt shrink-0">
          <Camera className="h-6 w-6" />
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-volt">
            Camera Placement Assistant
          </div>
          <h2 className="text-xl font-black text-white">
            Set Up Your Workout Space for {exerciseName}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Step 1: Distance */}
        <div className="rounded-2xl border border-obsidian-border bg-obsidian p-4 space-y-2">
          <div className="flex items-center gap-2 text-cyan-metric">
            <UserCheck className="h-5 w-5" />
            <span className="font-bold text-xs uppercase">1. Distance</span>
          </div>
          <p className="text-xs text-slate-muted leading-relaxed">
            Step back <strong>6 to 8 feet</strong> so your entire body (head to toes) is visible in the camera frame.
          </p>
        </div>

        {/* Step 2: Angle */}
        <div className="rounded-2xl border border-obsidian-border bg-obsidian p-4 space-y-2">
          <div className="flex items-center gap-2 text-volt">
            <Camera className="h-5 w-5" />
            <span className="font-bold text-xs uppercase">2. Best Angle</span>
          </div>
          <p className="text-xs text-slate-muted leading-relaxed">
            Stand at a <strong>45° or side profile angle</strong> so joint angles (knees, hips, elbows) are clearly measurable.
          </p>
        </div>

        {/* Step 3: Lighting */}
        <div className="rounded-2xl border border-obsidian-border bg-obsidian p-4 space-y-2">
          <div className="flex items-center gap-2 text-amber-400">
            <Sun className="h-5 w-5" />
            <span className="font-bold text-xs uppercase">3. Lighting</span>
          </div>
          <p className="text-xs text-slate-muted leading-relaxed">
            Avoid strong backlighting (windows behind you). Ensure the room is well-lit for clean joint tracking.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <div className="text-xs text-slate-muted flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Camera stream is 100% private and runs locally in your browser</span>
        </div>

        <button
          onClick={onDismiss}
          className="btn-volt text-xs px-6 py-3 font-bold cursor-pointer"
        >
          <Check className="h-4 w-4" /> I&apos;m in Position — Start Tracking
        </button>
      </div>
    </div>
  );
}
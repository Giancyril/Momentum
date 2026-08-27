"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Activity, Info, Shield, Sparkles } from "lucide-react";
import { LivePoseTracker } from "@/components/camera/LivePoseTracker";
import { CameraPositionGuide } from "@/components/camera/CameraPositionGuide";

const SUPPORTED_EXERCISES = [
  { id: "Bodyweight Squat", label: "Bodyweight Squat", focus: "Knee flexion & depth tracking" },
  { id: "Goblet Squat", label: "Goblet Squat", focus: "Knee tracking & upright torso" },
  { id: "Push-Up", label: "Push-Up", focus: "Elbow flare & spinal line" },
  { id: "Dumbbell Bicep Curl", label: "Dumbbell Bicep Curl", focus: "Elbow flexion & peak squeeze" },
  { id: "Walking Lunge", label: "Walking Lunge", focus: "Knee angle & stride control" },
];

export default function LiveFormPage() {
  const searchParams = useSearchParams();
  const initialExercise = searchParams.get("exercise") || "Bodyweight Squat";

  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [showGuide, setShowGuide] = useState<boolean>(true);

  useEffect(() => {
    const ex = searchParams.get("exercise");
    if (ex) setSelectedExercise(ex);
  }, [searchParams]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              href="/workouts"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-muted hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Workouts
            </Link>
            <span className="text-xs text-slate-muted">•</span>
            <span className="metric-chip">Client-Side Pose Engine</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Live Exercise Form Tracking</h1>
        </div>

        {/* Exercise Quick Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold uppercase text-slate-muted hidden sm:inline">
            Exercise:
          </label>
          <select
            value={selectedExercise}
            onChange={(e) => setSelectedExercise(e.target.value)}
            className="rounded-2xl border border-obsidian-border bg-obsidian-card px-4 py-2.5 text-xs font-bold text-white outline-none focus:border-volt transition cursor-pointer"
          >
            {SUPPORTED_EXERCISES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Camera Position Guide Overlay */}
      {showGuide ? (
        <CameraPositionGuide
          exerciseName={selectedExercise}
          onDismiss={() => setShowGuide(false)}
        />
      ) : (
        <div className="space-y-6">
          <LivePoseTracker exerciseName={selectedExercise} />

          {/* Quick Guide Trigger */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowGuide(true)}
              className="text-xs text-slate-muted hover:text-volt transition cursor-pointer flex items-center gap-1"
            >
              <Info className="h-3.5 w-3.5" /> Review camera positioning tips
            </button>
          </div>
        </div>
      )}

      {/* Architecture & Cost Advantage Callout */}
      <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-volt">
          <Sparkles className="h-4 w-4" />
          <span>Zero-Cloud Marginal Cost Architecture</span>
        </div>
        <p className="text-xs text-slate-muted leading-relaxed">
          Unlike cloud vision models that cost ~$18/minute to stream 30 FPS video, PulseAI executes 33-point pose landmark estimation entirely inside your browser using client-side vector geometry. Your video stream remains 100% private on your machine with near-zero latency.
        </p>
      </div>
    </div>
  );
}
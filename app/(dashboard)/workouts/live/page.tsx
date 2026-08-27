"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Activity, Info, Sparkles, CheckCircle2 } from "lucide-react";
import { LivePoseTracker } from "@/components/camera/LivePoseTracker";
import { CameraPositionGuide } from "@/components/camera/CameraPositionGuide";
import { RepCounterOverlay } from "@/components/camera/RepCounterOverlay";
import { JointAngles, FormFeedback } from "@/types/pose";
import {
  createInitialDetectorState,
  ExerciseDetectorState,
  processExerciseFrame,
} from "@/lib/pose/exerciseDetectors";

const SUPPORTED_EXERCISES = [
  { id: "Bodyweight Squat", label: "Bodyweight Squat", focus: "Knee flexion & depth tracking" },
  { id: "Goblet Squat", label: "Goblet Squat", focus: "Knee tracking & upright torso" },
  { id: "Push-Up", label: "Push-Up", focus: "Elbow flare & spinal line" },
  { id: "Dumbbell Bicep Curl", label: "Dumbbell Bicep Curl", focus: "Elbow flexion & peak squeeze" },
  { id: "Walking Lunge", label: "Walking Lunge", focus: "Knee angle & stride control" },
];

function LiveFormContent() {
  const searchParams = useSearchParams();
  const initialExercise = searchParams.get("exercise") || "Bodyweight Squat";

  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [showGuide, setShowGuide] = useState<boolean>(false);
  const [detectorState, setDetectorState] = useState<ExerciseDetectorState>(createInitialDetectorState);
  const [feedback, setFeedback] = useState<FormFeedback>({
    flags: [],
    score: 100,
    message: "Stand in frame to begin tracking.",
  });
  const [sessionSaveSuccess, setSessionSaveSuccess] = useState<string | null>(null);

  useEffect(() => {
    const ex = searchParams.get("exercise");
    if (ex) {
      setSelectedExercise(ex);
      setDetectorState(createInitialDetectorState());
    }
  }, [searchParams]);

  // Handle incoming live angle updates from camera
  const handleAnglesUpdate = useCallback(
    (angles: JointAngles) => {
      setDetectorState((prevState) => {
        const { state: nextState, feedback: nextFeedback } = processExerciseFrame(
          selectedExercise,
          angles,
          prevState
        );
        setFeedback(nextFeedback);
        return nextState;
      });
    },
    [selectedExercise]
  );

  const handleResetSet = () => {
    setDetectorState(createInitialDetectorState());
    setFeedback({
      flags: [],
      score: 100,
      message: "Ready. Begin your first rep.",
    });
  };

  const handleSaveSession = async (reps: number, score: number) => {
    try {
      const res = await fetch("/api/workouts/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseName: selectedExercise,
          repsCompleted: reps,
          formAccuracyScore: score,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSessionSaveSuccess(`Saved ${reps} reps of ${selectedExercise} (${score}% form accuracy) to your workout journal!`);
        setTimeout(() => setSessionSaveSuccess(null), 5000);
      }
    } catch (err: any) {
      console.error("Failed to save session:", err);
    }
  };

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
            <span className="metric-chip">Real-Time Joint Angle Math</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Live Exercise Form Coach</h1>
        </div>

        {/* Exercise Quick Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold uppercase text-slate-muted hidden sm:inline">
            Exercise:
          </label>
          <select
            value={selectedExercise}
            onChange={(e) => {
              setSelectedExercise(e.target.value);
              setDetectorState(createInitialDetectorState());
            }}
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

      {sessionSaveSuccess && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-center gap-2.5 text-xs font-bold text-emerald-400 animate-fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{sessionSaveSuccess}</span>
        </div>
      )}

      {/* Camera Position Guide Overlay */}
      {showGuide ? (
        <CameraPositionGuide
          exerciseName={selectedExercise}
          onDismiss={() => setShowGuide(false)}
        />
      ) : (
        <div className="space-y-6">
          {/* Live Camera / Simulation Canvas */}
          <LivePoseTracker
            exerciseName={selectedExercise}
            onAnglesUpdate={handleAnglesUpdate}
          />

          {/* Rep Counter & Form Feedback Overlay */}
          <RepCounterOverlay
            state={detectorState}
            feedback={feedback}
            exerciseName={selectedExercise}
            onResetSet={handleResetSet}
            onSaveSession={handleSaveSession}
          />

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
          <span>Pattern-Based Joint Landmark Analysis</span>
        </div>
        <p className="text-xs text-slate-muted leading-relaxed">
          Rep counting and form feedback are computed locally from 33 body landmarks and joint angle trigonometry. For example, during squats, depth is validated when the hip-to-knee-to-ankle angle dips below 95°.
        </p>
      </div>
    </div>
  );
}

export default function LiveFormPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-muted">Loading live pose workspace...</div>}>
      <LiveFormContent />
    </Suspense>
  );
}
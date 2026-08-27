"use client";

import React, { useState } from "react";
import {
  Flame,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Zap,
  Activity,
  Award,
  Check,
} from "lucide-react";
import { FormFeedback, RepPhase } from "@/types/pose";
import { ExerciseDetectorState } from "@/lib/pose/exerciseDetectors";

interface RepCounterOverlayProps {
  state: ExerciseDetectorState;
  feedback: FormFeedback;
  exerciseName: string;
  onResetSet: () => void;
  onSaveSession: (reps: number, score: number) => void;
}

export function RepCounterOverlay({
  state,
  feedback,
  exerciseName,
  onResetSet,
  onSaveSession,
}: RepCounterOverlayProps) {
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const avgScore =
    state.historyScores.length > 0
      ? Math.round(
          state.historyScores.reduce((a, b) => a + b, 0) / state.historyScores.length
        )
      : feedback.score;

  const getPhaseBadge = (phase: RepPhase) => {
    switch (phase) {
      case "start":
        return <span className="text-slate-muted">READY • STAND TALL</span>;
      case "eccentric":
        return <span className="text-cyan-metric font-bold animate-pulse">DESCENT ↘ (LOWERING)</span>;
      case "bottom":
        return <span className="text-volt font-black">MAX DEPTH REACHED ✓</span>;
      case "concentric":
        return <span className="text-volt font-bold">DRIVE UP ↗</span>;
      default:
        return <span>TRACKING</span>;
    }
  };

  const handleFinish = () => {
    setShowSummaryModal(true);
  };

  const handleConfirmSave = () => {
    onSaveSession(state.repCount, avgScore);
    setIsSaved(true);
    setTimeout(() => {
      setShowSummaryModal(false);
      setIsSaved(false);
      onResetSet();
    }, 1200);
  };

  return (
    <>
      {/* Live In-Video HUD Overlay Controls */}
      <div className="space-y-3">
        {/* Main Counters Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Big Rep Counter */}
          <div className="card p-5 border-volt/40 bg-obsidian-card text-center flex flex-col justify-center items-center shadow-volt-glow">
            <div className="text-[10px] uppercase font-bold tracking-widest text-volt">
              Completed Reps
            </div>
            <div className="text-5xl font-black text-white font-mono tracking-tight my-1">
              {String(state.repCount).padStart(2, "0")}
            </div>
            <div className="text-[11px] text-slate-muted font-medium">
              {state.validReps} clean reps with full range
            </div>
          </div>

          {/* Movement Phase & Real-Time Cue */}
          <div className="card p-5 border-obsidian-border bg-obsidian-card space-y-2 flex flex-col justify-center sm:col-span-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-muted">
                Movement Phase
              </span>
              <div className="text-xs font-mono">{getPhaseBadge(state.phase)}</div>
            </div>

            {/* Live Feedback Banner */}
            <div
              className={`rounded-2xl p-3 flex items-start gap-2.5 border text-xs font-medium transition-all duration-200 ${
                feedback.flags.length > 0
                  ? "bg-coral-alert/10 border-coral-alert/40 text-coral-alert"
                  : "bg-volt/10 border-volt/40 text-volt"
              }`}
            >
              {feedback.flags.length > 0 ? (
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              ) : (
                <Zap className="h-4 w-4 shrink-0 mt-0.5" />
              )}
              <div className="leading-snug">{feedback.message}</div>
            </div>
          </div>
        </div>

        {/* Set Control Buttons */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            onClick={onResetSet}
            className="btn-ghost text-xs px-4 py-2.5"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Rep Count
          </button>

          <button
            onClick={handleFinish}
            disabled={state.repCount === 0}
            className="btn-volt text-xs px-6 py-2.5 disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" /> Finish Set & Log Workout
          </button>
        </div>
      </div>

      {/* Session Summary Modal */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="card p-6 sm:p-8 max-w-md w-full space-y-6 border-volt/40 bg-obsidian shadow-2xl">
            <div className="text-center space-y-2">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-volt text-obsidian">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black text-white">Set Complete!</h3>
              <p className="text-xs text-slate-muted">
                {exerciseName} • Form Telemetry Summary
              </p>
            </div>

            {/* Score Grid */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4">
                <div className="text-[10px] uppercase font-bold text-slate-muted">Total Reps</div>
                <div className="text-3xl font-black text-white mt-1">{state.repCount}</div>
                <div className="text-[10px] text-volt">{state.validReps} perfect depth</div>
              </div>

              <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4">
                <div className="text-[10px] uppercase font-bold text-slate-muted">Form Score</div>
                <div className="text-3xl font-black text-volt mt-1">{avgScore}%</div>
                <div className="text-[10px] text-cyan-metric">Camera verified</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowSummaryModal(false)}
                className="btn-ghost flex-1 justify-center text-xs py-3"
              >
                Resume Set
              </button>

              <button
                onClick={handleConfirmSave}
                disabled={isSaved}
                className={`btn-volt flex-1 justify-center text-xs py-3 font-bold ${
                  isSaved ? "bg-emerald-400 text-obsidian" : ""
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="h-4 w-4" /> Logged!
                  </>
                ) : (
                  "Save to Workout Log"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
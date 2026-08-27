"use client";

import React from "react";
import { ChatWindow } from "@/components/coach/ChatWindow";
import { Sparkles, MessageSquare, Zap, Activity, Dumbbell, ShieldAlert } from "lucide-react";

export default function CoachPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="metric-chip">Conversational AI Telemetry</span>
            <span className="text-xs text-slate-muted">• 24/7 Intelligent Training Assistant</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">AI Coach</h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-muted bg-obsidian-card border border-obsidian-border px-3.5 py-2 rounded-xl">
          <Sparkles className="h-3.5 w-3.5 text-volt" />
          <span>Real-Time Biomechanics & Macro Sync</span>
        </div>
      </div>

      {/* Main Grid: Telemetry Context Sidebar + Chat Window */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Athlete Context Sidebar */}
        <div className="space-y-5 lg:col-span-1">
          {/* Athlete Profile Card */}
          <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt/10 border border-volt/20 text-volt">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-white">Active Synced Profile</h3>
                <p className="text-[11px] text-slate-muted">7-Day Aggregated Telemetry</p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-obsidian-border text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-muted">Goal</span>
                <span className="font-bold text-white">Hypertrophy / Lean Recomp</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-muted">Daily Calorie Target</span>
                <span className="font-bold text-volt">2,200 kcal</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-muted">Protein Target</span>
                <span className="font-bold text-white">150g</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-muted">Recent Form Score</span>
                <span className="font-bold text-emerald-400">96% (Squat)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-muted">Active Habit Streak</span>
                <span className="font-bold text-volt">5 Days 🔥</span>
              </div>
            </div>
          </div>

          {/* Coaching Capabilities Callout */}
          <div className="rounded-2xl border border-obsidian-border bg-obsidian p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-muted">What Coach Can Do</h4>
            <ul className="space-y-2 text-xs text-slate-muted">
              <li className="flex items-start gap-2">
                <span className="text-volt font-bold">•</span>
                <span>Analyze your joint angles and rep execution cues</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-volt font-bold">•</span>
                <span>Calculate exact meal portions for your protein goals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-volt font-bold">•</span>
                <span>Adjust workout intensity based on sleep & recovery data</span>
              </li>
            </ul>
          </div>

          {/* Medical Safety Disclaimer */}
          <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4 flex items-start gap-2.5 text-[11px] text-slate-muted">
            <ShieldAlert className="h-4 w-4 text-slate-muted shrink-0 mt-0.5" />
            <span>Coach provides fitness guidance grounded in sports science, not medical treatment.</span>
          </div>
        </div>

        {/* Streaming Chat Window */}
        <div className="lg:col-span-2">
          <ChatWindow />
        </div>
      </div>
    </div>
  );
}
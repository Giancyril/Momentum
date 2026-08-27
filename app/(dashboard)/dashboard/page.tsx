"use client";

import React from "react";
import Link from "next/link";
import {
  Dumbbell,
  Camera,
  Activity,
  CheckSquare,
  BarChart2,
  ArrowRight,
  Flame,
  Droplet,
  Moon,
  Sparkles,
  Play,
  TrendingUp,
  Scale,
} from "lucide-react";

export default function DashboardPage() {
  const dailyTargetCalories = 2400;
  const currentCalories = 1840;
  const calPct = Math.round((currentCalories / dailyTargetCalories) * 100);

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Athlete Welcome & Daily Streak Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex items-center gap-1 text-xs font-black text-volt">
              <Flame className="h-4 w-4 fill-volt" /> 5-Day Streak
            </span>
            <span className="text-xs text-slate-muted">•</span>
            <span className="text-xs text-cyan-metric font-semibold">In Recovery Zone</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Ready to train, <span className="text-volt">Athlete</span> 👋
          </h1>
          <p className="text-sm text-slate-muted mt-1">
            Here is your daily training, nutrition, and recovery summary.
          </p>
        </div>

        <Link
          href="/workouts/live"
          className="btn-volt text-xs px-5 py-3 shadow-volt-glow self-start sm:self-center"
        >
          <Activity className="h-4 w-4" /> Start Live Form Check
        </Link>
      </div>

      {/* 4-Card Daily Telemetry Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Calories */}
        <div className="card p-4.5 space-y-2 border-volt/30 bg-volt/5">
          <div className="flex items-center justify-between text-xs font-bold text-volt">
            <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5" /> Calories</span>
            <span>{calPct}%</span>
          </div>
          <div className="text-2xl font-black text-white">{currentCalories} <span className="text-xs font-normal text-slate-muted">/ {dailyTargetCalories}</span></div>
          <div className="h-1.5 w-full rounded-full bg-obsidian overflow-hidden">
            <div style={{ width: `${calPct}%` }} className="bg-volt h-full" />
          </div>
        </div>

        {/* Protein */}
        <div className="card p-4.5 space-y-2 border-cyan-metric/30 bg-cyan-metric/5">
          <div className="flex items-center justify-between text-xs font-bold text-cyan-metric">
            <span className="flex items-center gap-1"><Dumbbell className="h-3.5 w-3.5" /> Protein</span>
            <span>104%</span>
          </div>
          <div className="text-2xl font-black text-white">158g <span className="text-xs font-normal text-slate-muted">/ 150g</span></div>
          <div className="h-1.5 w-full rounded-full bg-obsidian overflow-hidden">
            <div style={{ width: "100%" }} className="bg-cyan-metric h-full" />
          </div>
        </div>

        {/* Hydration */}
        <div className="card p-4.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-cyan-metric">
            <span className="flex items-center gap-1"><Droplet className="h-3.5 w-3.5" /> Water</span>
            <span>67%</span>
          </div>
          <div className="text-2xl font-black text-white">2,000 <span className="text-xs font-normal text-slate-muted">/ 3,000ml</span></div>
          <div className="h-1.5 w-full rounded-full bg-obsidian overflow-hidden">
            <div style={{ width: "67%" }} className="bg-cyan-metric h-full" />
          </div>
        </div>

        {/* Sleep */}
        <div className="card p-4.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-muted">
            <span className="flex items-center gap-1"><Moon className="h-3.5 w-3.5" /> Sleep</span>
            <span className="text-volt">Optimal</span>
          </div>
          <div className="text-2xl font-black text-white">7.5h <span className="text-xs font-normal text-slate-muted">/ 8.0h</span></div>
          <div className="h-1.5 w-full rounded-full bg-obsidian overflow-hidden">
            <div style={{ width: "93%" }} className="bg-volt h-full" />
          </div>
        </div>
      </div>

      {/* Today's Scheduled Workout Banner */}
      <div className="card p-6 border-volt/40 bg-gradient-to-r from-obsidian-card via-obsidian-card to-volt/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-volt">
                Today&apos;s Workout
              </span>
              <span className="text-xs text-slate-muted">•</span>
              <span className="text-xs text-slate-muted">Week 1, Day 2</span>
            </div>
            <h3 className="text-xl font-black text-white">Lower Body Power & Knee Tracking</h3>
            <p className="text-xs text-slate-muted">
              Goblet Squats • Walking Lunges • Glute Bridge & Core Hold (~45 mins)
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/workouts/live?exercise=Goblet%20Squat"
              className="btn-ghost text-xs px-4 py-2.5"
            >
              <Activity className="h-3.5 w-3.5" /> Camera HUD
            </Link>
            <Link
              href="/workouts"
              className="btn-volt text-xs px-5 py-2.5"
            >
              <Play className="h-3.5 w-3.5 fill-obsidian" /> Start Workout
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            href="/meals/scan"
            className="card p-5 flex items-center justify-between group hover:border-volt/50 transition cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-volt/10 text-volt group-hover:scale-105 transition">
                <Camera className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white group-hover:text-volt transition">
                  Scan Meal Photo
                </h4>
                <p className="text-xs text-slate-muted mt-0.5">
                  Instant AI food detection with USDA-grounded calories & macros
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-muted group-hover:text-volt transition shrink-0 ml-2" />
          </Link>

          <Link
            href="/workouts/generate"
            className="card p-5 flex items-center justify-between group hover:border-cyan-metric/50 transition cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-metric/10 text-cyan-metric group-hover:scale-105 transition">
                <Dumbbell className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white group-hover:text-cyan-metric transition">
                  Personalized Workout Planner
                </h4>
                <p className="text-xs text-slate-muted mt-0.5">
                  Build 4-week periodized programs customized to your equipment
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-muted group-hover:text-cyan-metric transition shrink-0 ml-2" />
          </Link>

          <Link
            href="/habits"
            className="card p-5 flex items-center justify-between group hover:border-volt/50 transition cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-volt/10 text-volt group-hover:scale-105 transition">
                <CheckSquare className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white group-hover:text-volt transition">
                  Daily Habit Tracker
                </h4>
                <p className="text-xs text-slate-muted mt-0.5">
                  Water intake, sleep duration, and 7-day weight trend lines
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-muted group-hover:text-volt transition shrink-0 ml-2" />
          </Link>

          <Link
            href="/insights"
            className="card p-5 flex items-center justify-between group hover:border-cyan-metric/50 transition cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-metric/10 text-cyan-metric group-hover:scale-105 transition">
                <BarChart2 className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white group-hover:text-cyan-metric transition">
                  Weekly Performance Recap
                </h4>
                <p className="text-xs text-slate-muted mt-0.5">
                  AI performance analysis grounded strictly in your logged numbers
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-muted group-hover:text-cyan-metric transition shrink-0 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
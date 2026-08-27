"use client";

import React, { useState } from "react";
import { TrendingUp, BarChart2, Calendar, Flame, Moon, Scale } from "lucide-react";
import { HabitLog } from "@/types/habits";

interface MetricTrendChartProps {
  logs: HabitLog[];
}

export function MetricTrendChart({ logs }: MetricTrendChartProps) {
  const [activeTab, setActiveTab] = useState<"weight" | "calories" | "sleep">("weight");

  // Calorie estimations mock from meal logs
  const calorieData = [
    { day: "Fri", calories: 2350, protein: 155, date: "08/21" },
    { day: "Sat", calories: 2420, protein: 160, date: "08/22" },
    { day: "Sun", calories: 2180, protein: 140, date: "08/23" },
    { day: "Mon", calories: 2500, protein: 168, date: "08/24" },
    { day: "Tue", calories: 2390, protein: 152, date: "08/25" },
    { day: "Wed", calories: 2450, protein: 165, date: "08/26" },
    { day: "Thu", calories: 2320, protein: 158, date: "08/27" },
  ];

  return (
    <div className="card p-6 space-y-6 animate-fade-in">
      {/* Chart Tabs & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-volt">
            Progress Telemetry
          </div>
          <h3 className="text-xl font-black text-white">7-Day Trend Visualizations</h3>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 rounded-2xl bg-obsidian p-1 border border-obsidian-border self-start">
          <button
            onClick={() => setActiveTab("weight")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              activeTab === "weight"
                ? "bg-volt text-obsidian shadow-2xs"
                : "text-slate-muted hover:text-white"
            }`}
          >
            <Scale className="h-3.5 w-3.5" /> Weight
          </button>

          <button
            onClick={() => setActiveTab("calories")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              activeTab === "calories"
                ? "bg-volt text-obsidian shadow-2xs"
                : "text-slate-muted hover:text-white"
            }`}
          >
            <Flame className="h-3.5 w-3.5" /> Calories & Macros
          </button>

          <button
            onClick={() => setActiveTab("sleep")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              activeTab === "sleep"
                ? "bg-volt text-obsidian shadow-2xs"
                : "text-slate-muted hover:text-white"
            }`}
          >
            <Moon className="h-3.5 w-3.5" /> Sleep & Recovery
          </button>
        </div>
      </div>

      {/* Chart View 1: Weight Progression SVG */}
      {activeTab === "weight" && (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between text-xs">
            <span className="text-slate-muted">Average: <strong>78.1 kg</strong></span>
            <span className="text-emerald-400 font-bold">Trend: Steady Lean Deficit (-0.6kg)</span>
          </div>

          <div className="relative h-48 w-full rounded-2xl bg-obsidian p-4 border border-obsidian-border flex items-end justify-between gap-2">
            {logs.map((log, idx) => {
              const wt = log.weightKg || 78.0;
              const heightPct = Math.max(20, Math.min(90, (wt - 76) * 35));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="opacity-0 group-hover:opacity-100 text-[10px] font-mono font-bold text-volt transition bg-obsidian-card px-1.5 py-0.5 rounded border border-obsidian-border">
                    {wt}kg
                  </div>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className="w-full max-w-[28px] rounded-t-lg bg-gradient-to-t from-volt/20 to-volt border-t-2 border-volt transition-all group-hover:brightness-125"
                  />
                  <span className="text-[10px] text-slate-muted font-mono">{log.logDate.slice(5)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Chart View 2: Daily Calories & Protein */}
      {activeTab === "calories" && (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between text-xs">
            <span className="text-slate-muted">Daily Target: <strong>2,400 kcal</strong> • <strong>150g Protein</strong></span>
            <span className="text-volt font-bold">Protein Adherence: 104% avg</span>
          </div>

          <div className="relative h-48 w-full rounded-2xl bg-obsidian p-4 border border-obsidian-border flex items-end justify-between gap-2">
            {calorieData.map((d, idx) => {
              const calHeight = Math.round((d.calories / 2800) * 85);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="opacity-0 group-hover:opacity-100 text-[10px] font-mono text-cyan-metric transition bg-obsidian-card px-1.5 py-0.5 rounded border border-obsidian-border text-center">
                    <div>{d.calories} kcal</div>
                    <div className="text-volt">{d.protein}g P</div>
                  </div>
                  <div
                    style={{ height: `${calHeight}%` }}
                    className="w-full max-w-[28px] rounded-t-lg bg-gradient-to-t from-cyan-metric/20 to-cyan-metric border-t-2 border-cyan-metric transition-all group-hover:brightness-125"
                  />
                  <span className="text-[10px] text-slate-muted font-mono">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Chart View 3: Sleep Duration */}
      {activeTab === "sleep" && (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between text-xs">
            <span className="text-slate-muted">Target: <strong>8.0 Hours</strong></span>
            <span className="text-cyan-metric font-bold">Average: 7.4 Hours / night</span>
          </div>

          <div className="relative h-48 w-full rounded-2xl bg-obsidian p-4 border border-obsidian-border flex items-end justify-between gap-2">
            {logs.map((log, idx) => {
              const sleep = log.sleepHours || 7.0;
              const sleepHeight = Math.round((sleep / 10) * 85);
              const isOptimal = sleep >= 7.5;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                  <div className="opacity-0 group-hover:opacity-100 text-[10px] font-mono font-bold text-white transition bg-obsidian-card px-1.5 py-0.5 rounded border border-obsidian-border">
                    {sleep}h
                  </div>
                  <div
                    style={{ height: `${sleepHeight}%` }}
                    className={`w-full max-w-[28px] rounded-t-lg border-t-2 transition-all group-hover:brightness-125 ${
                      isOptimal
                        ? "bg-gradient-to-t from-volt/20 to-volt border-volt"
                        : "bg-gradient-to-t from-amber-400/20 to-amber-400 border-amber-400"
                    }`}
                  />
                  <span className="text-[10px] text-slate-muted font-mono">{log.logDate.slice(5)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
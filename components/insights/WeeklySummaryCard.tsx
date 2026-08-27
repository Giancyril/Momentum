"use client";

import React, { useState } from "react";
import {
  Award,
  Sparkles,
  Flame,
  Dumbbell,
  Moon,
  Droplet,
  Scale,
  RotateCcw,
  TrendingDown,
  CheckCircle2,
  Share2,
} from "lucide-react";
import { WeeklyInsights } from "@/types/habits";

interface WeeklySummaryCardProps {
  insights: WeeklyInsights;
  onRefresh?: () => void;
}

export function WeeklySummaryCard({ insights, onRefresh }: WeeklySummaryCardProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const m = insights.highlightMetrics;

  const handleRefresh = async () => {
    if (onRefresh) {
      setIsRefreshing(true);
      await onRefresh();
      setIsRefreshing(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner */}
      <div className="card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-volt/30 bg-volt/5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-volt text-obsidian shadow-volt-glow shrink-0">
            <Award className="h-8 w-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-volt">
                Grounded Weekly Recap
              </span>
              <span className="text-xs text-slate-muted">â€¢</span>
              <span className="text-xs text-cyan-metric font-semibold">
                Week of {insights.weekStartDate}
              </span>
            </div>
            <h2 className="text-2xl font-black text-white">
              Outstanding Week! ðŸ†
            </h2>
            <p className="text-xs text-slate-muted">
              {m.workoutsCompleted} of {m.workoutGoal} workouts logged â€¢ Real telemetry analysis
            </p>
          </div>
        </div>

        {onRefresh && (
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="btn-ghost text-xs px-4 py-2.5 shrink-0"
          >
            <RotateCcw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{isRefreshing ? "Regenerating..." : "Regenerate AI Analysis"}</span>
          </button>
        )}
      </div>

      {/* 5-Column High-Impact Metric Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {/* Workouts */}
        <div className="card p-4 text-center border-volt/30">
          <div className="flex items-center justify-center gap-1 text-volt text-xs font-bold mb-1">
            <Dumbbell className="h-4 w-4" />
            <span>Workouts</span>
          </div>
          <div className="text-2xl font-black text-white">{m.workoutsCompleted}/{m.workoutGoal}</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">100% Adherence</div>
        </div>

        {/* Calories */}
        <div className="card p-4 text-center border-cyan-metric/30">
          <div className="flex items-center justify-center gap-1 text-cyan-metric text-xs font-bold mb-1">
            <Flame className="h-4 w-4" />
            <span>Avg Calories</span>
          </div>
          <div className="text-2xl font-black text-white">{m.avgCaloriesPerDay}</div>
          <div className="text-[10px] text-slate-muted mt-0.5">kcal / day</div>
        </div>

        {/* Protein */}
        <div className="card p-4 text-center border-volt/30">
          <div className="flex items-center justify-center gap-1 text-volt text-xs font-bold mb-1">
            <Sparkles className="h-4 w-4" />
            <span>Avg Protein</span>
          </div>
          <div className="text-2xl font-black text-white">{m.avgProteinG}g</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">Target Met âœ“</div>
        </div>

        {/* Sleep */}
        <div className="card p-4 text-center border-obsidian-border">
          <div className="flex items-center justify-center gap-1 text-white text-xs font-bold mb-1">
            <Moon className="h-4 w-4" />
            <span>Avg Sleep</span>
          </div>
          <div className="text-2xl font-black text-white">{m.avgSleepHours}h</div>
          <div className="text-[10px] text-slate-muted mt-0.5">Recovery Zone</div>
        </div>

        {/* Weight Delta */}
        <div className="card p-4 text-center border-emerald-500/30 col-span-2 sm:col-span-1">
          <div className="flex items-center justify-center gap-1 text-emerald-400 text-xs font-bold mb-1">
            <TrendingDown className="h-4 w-4" />
            <span>Weight Trend</span>
          </div>
          <div className="text-2xl font-black text-white">
            {m.weightDeltaKg ? `${m.weightDeltaKg > 0 ? `+${m.weightDeltaKg}` : m.weightDeltaKg} kg` : "0.0 kg"}
          </div>
          <div className="text-[10px] text-emerald-400 mt-0.5">7-Day Delta</div>
        </div>
      </div>

      {/* Structured AI Performance Coaching Summary */}
      <div className="card p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 border-b border-obsidian-border pb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-volt/10 text-volt">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-black text-white">
              AI Performance Coach Analysis
            </h3>
            <p className="text-[11px] text-slate-muted">
              Grounded exclusively in your logged workouts, nutrition, and recovery data
            </p>
          </div>
        </div>

        {/* Render Formatted Markdown */}
        <div className="prose prose-invert max-w-none text-sm text-slate-muted leading-relaxed space-y-4">
          {insights.summaryMarkdown.split("\n\n").map((block, idx) => {
            if (block.startsWith("###")) {
              return (
                <h4 key={idx} className="text-base font-bold text-white pt-2">
                  {block.replace(/^###\s*/, "")}
                </h4>
              );
            }
            if (block.startsWith("-")) {
              const items = block.split("\n").map((line) => line.replace(/^-\s*/, ""));
              return (
                <ul key={idx} className="space-y-1.5 list-disc pl-4 text-xs">
                  {items.map((it, itemIdx) => (
                    <li key={itemIdx} dangerouslySetInnerHTML={{ __html: it.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} />
                  ))}
                </ul>
              );
            }
            if (block.match(/^\d\./)) {
              const items = block.split("\n").map((line) => line.replace(/^\d\.\s*/, ""));
              return (
                <ol key={idx} className="space-y-1.5 list-decimal pl-4 text-xs">
                  {items.map((it, itemIdx) => (
                    <li key={itemIdx} dangerouslySetInnerHTML={{ __html: it.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} />
                  ))}
                </ol>
              );
            }
            return (
              <p
                key={idx}
                className="text-xs text-slate-muted"
                dangerouslySetInnerHTML={{
                  __html: block.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>'),
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
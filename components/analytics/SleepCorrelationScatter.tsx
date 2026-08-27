"use client";

import React from "react";
import { SleepPerformanceCorrelationPoint } from "@/lib/analytics/aggregator";
import { Moon, Sparkles } from "lucide-react";

interface Props {
  data: SleepPerformanceCorrelationPoint[];
  correlationText: string;
}

export function SleepCorrelationScatter({ data, correlationText }: Props) {
  if (!data || data.length === 0) return null;

  return (
    <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-white">Sleep vs Form Accuracy Correlation</h3>
            <span className="metric-chip">Recovery Biometrics</span>
          </div>
          <p className="text-xs text-slate-muted mt-0.5">{correlationText}</p>
        </div>

        <div className="flex items-center gap-1.5 bg-cyan-metric/10 border border-cyan-metric/20 text-cyan-metric px-3 py-1.5 rounded-xl text-xs font-bold">
          <Moon className="h-3.5 w-3.5" />
          <span>Sleep Impact</span>
        </div>
      </div>

      {/* Correlation Points Feed */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {data.map((pt) => {
          const isHighSleep = pt.sleepHours >= 7.5;
          return (
            <div
              key={pt.date}
              className="rounded-xl border border-obsidian-border bg-obsidian p-3.5 flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white">{pt.workoutName}</span>
                  <span className="text-[10px] text-slate-muted">• {pt.date}</span>
                </div>
                <span className={`text-[11px] font-bold ${isHighSleep ? "text-cyan-metric" : "text-slate-400"}`}>
                  {pt.sleepHours} hrs sleep
                </span>
              </div>

              <div className="text-right">
                <span className="text-xs font-black text-emerald-400">{pt.formAccuracyScore}%</span>
                <span className="block text-[9px] uppercase font-bold text-slate-muted">Form Score</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
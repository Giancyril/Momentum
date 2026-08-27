"use client";

import React from "react";
import { CalorieEnergyBalancePoint } from "@/lib/analytics/aggregator";
import { Flame, Scale } from "lucide-react";

interface Props {
  data: CalorieEnergyBalancePoint[];
}

export function CalorieDeficitChart({ data }: Props) {
  if (!data || data.length === 0) return null;

  return (
    <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-white">Daily Energy Balance</h3>
            <span className="metric-chip">Caloric Trajectory</span>
          </div>
          <p className="text-xs text-slate-muted mt-0.5">Surplus / Deficit relative to 2,200 kcal daily target</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-muted">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Deficit</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" /> Surplus</span>
        </div>
      </div>

      {/* Bar graph */}
      <div className="grid grid-cols-7 gap-2 pt-4">
        {data.map((pt) => {
          const isDeficit = pt.balanceKcal < 0;
          const absVal = Math.abs(pt.balanceKcal);
          const barHeight = Math.min(100, Math.max(15, (absVal / 200) * 80));

          return (
            <div key={pt.date} className="flex flex-col items-center gap-2">
              <span className={`text-[10px] font-bold ${isDeficit ? "text-emerald-400" : "text-amber-400"}`}>
                {pt.balanceKcal > 0 ? `+${pt.balanceKcal}` : pt.balanceKcal}
              </span>

              {/* Bar track */}
              <div className="h-24 w-full rounded-xl bg-obsidian border border-obsidian-border flex items-end justify-center p-1">
                <div
                  className={`w-full rounded-lg transition-all ${
                    isDeficit ? "bg-emerald-500/80 shadow-sm shadow-emerald-500/20" : "bg-amber-500/80 shadow-sm shadow-amber-500/20"
                  }`}
                  style={{ height: `${barHeight}%` }}
                />
              </div>

              <span className="text-[10px] font-bold text-slate-muted">{pt.date}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
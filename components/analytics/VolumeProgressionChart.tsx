"use client";

import React from "react";
import { WeeklyVolumePoint } from "@/lib/analytics/aggregator";
import { TrendingUp, Dumbbell, Activity } from "lucide-react";

interface Props {
  data: WeeklyVolumePoint[];
}

export function VolumeProgressionChart({ data }: Props) {
  if (!data || data.length === 0) return null;

  const svgWidth = 550;
  const svgHeight = 180;
  const paddingX = 40;
  const paddingY = 30;

  const maxVolume = Math.max(...data.map((d) => d.totalVolumeKg));
  const minVolume = Math.min(...data.map((d) => d.totalVolumeKg));
  const range = maxVolume - minVolume || 1;

  const points = data.map((d, idx) => {
    const x = paddingX + (idx / Math.max(1, data.length - 1)) * (svgWidth - paddingX * 2);
    const y = svgHeight - paddingY - ((d.totalVolumeKg - minVolume) / range) * (svgHeight - paddingY * 2);
    return { x, y, ...d };
  });

  const polylineStr = points.map((p) => `${p.x},${p.y}`).join(" ");

  const latestVol = data[data.length - 1].totalVolumeKg;
  const firstVol = data[0].totalVolumeKg;
  const growthPct = Number((((latestVol - firstVol) / firstVol) * 100).toFixed(1));

  return (
    <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-black text-white">4-Week Volume Progression</h3>
            <span className="metric-chip">Hypertrophy Overload</span>
          </div>
          <p className="text-xs text-slate-muted mt-0.5">Total tonnage lifted per training week (Sets × Reps × Load)</p>
        </div>

        <div className="flex items-center gap-2 bg-volt/10 border border-volt/20 px-3 py-1.5 rounded-xl text-xs font-black text-volt">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>+{growthPct}% Volume Expansion</span>
        </div>
      </div>

      {/* SVG Area Chart */}
      <div className="relative rounded-xl border border-obsidian-border bg-obsidian p-4 overflow-hidden">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-48 overflow-visible">
          <defs>
            <linearGradient id="volGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#CCFF00" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={paddingX} y1={paddingY} x2={svgWidth - paddingX} y2={paddingY} stroke="#222733" strokeDasharray="3 3" />
          <line x1={paddingX} y1={svgHeight / 2} x2={svgWidth - paddingX} y2={svgHeight / 2} stroke="#222733" strokeDasharray="3 3" />
          <line x1={paddingX} y1={svgHeight - paddingY} x2={svgWidth - paddingX} y2={svgHeight - paddingY} stroke="#222733" strokeDasharray="3 3" />

          {/* Fill Area */}
          <polygon
            points={`${points[0].x},${svgHeight - paddingY} ${polylineStr} ${points[points.length - 1].x},${svgHeight - paddingY}`}
            fill="url(#volGradient)"
          />

          {/* Curve */}
          <polyline
            points={polylineStr}
            fill="none"
            stroke="#CCFF00"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Points & Data Labels */}
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="5" fill="#0B0D10" stroke="#CCFF00" strokeWidth="2.5" />
              <text x={p.x} y={p.y - 12} fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                {p.totalVolumeKg.toLocaleString()} kg
              </text>
              <text x={p.x} y={svgHeight - 10} fill="#8E95A5" fontSize="10" fontWeight="bold" textAnchor="middle">
                {p.weekLabel}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Week Breakdown Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-obsidian-border text-xs">
        {data.map((d) => (
          <div key={d.weekLabel} className="rounded-xl border border-obsidian-border bg-obsidian p-3 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-muted">{d.weekLabel}</span>
            <div className="flex justify-between items-baseline">
              <span className="font-bold text-white">{d.totalReps} Reps</span>
              <span className="text-[11px] font-bold text-emerald-400">{d.avgFormScore}% Form</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
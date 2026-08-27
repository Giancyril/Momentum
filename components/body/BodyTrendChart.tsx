"use client";

import React, { useState } from "react";
import { MeasurementTrend } from "@/types/body";
import { TrendingDown, TrendingUp, Minus, Activity } from "lucide-react";

interface Props {
  trends: MeasurementTrend[];
}

export function BodyTrendChart({ trends }: Props) {
  const [selectedMetric, setSelectedMetric] = useState<string>(trends[0]?.metric || "weightKg");

  if (!trends || trends.length === 0) {
    return (
      <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-8 text-center text-slate-muted text-xs">
        No measurement history recorded yet. Complete your first check-in above.
      </div>
    );
  }

  const activeTrend = trends.find((t) => t.metric === selectedMetric) || trends[0];
  const history = activeTrend.history;

  // Build SVG path for trend line
  const minVal = Math.min(...history.map((h) => h.value));
  const maxVal = Math.max(...history.map((h) => h.value));
  const range = maxVal - minVal || 1;

  const svgWidth = 500;
  const svgHeight = 160;
  const paddingX = 30;
  const paddingY = 25;

  const points = history.map((pt, idx) => {
    const x = paddingX + (idx / Math.max(1, history.length - 1)) * (svgWidth - paddingX * 2);
    const y = svgHeight - paddingY - ((pt.value - minVal) / range) * (svgHeight - paddingY * 2);
    return { x, y, ...pt };
  });

  const polylineStr = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-6 space-y-6">
      {/* Metric selection pills */}
      <div className="flex flex-wrap items-center gap-2">
        {trends.map((t) => {
          const isSelected = t.metric === selectedMetric;
          return (
            <button
              key={t.metric}
              onClick={() => setSelectedMetric(t.metric)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? "bg-volt text-obsidian shadow-sm shadow-volt/20"
                  : "border border-obsidian-border bg-obsidian text-slate-muted hover:text-white hover:border-volt/40"
              }`}
            >
              <span>{t.label}</span>
              <span className={`text-[10px] ${isSelected ? "text-obsidian/80" : "text-volt"}`}>
                {t.changeValue > 0 ? `+${t.changeValue}` : t.changeValue} {t.unit}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Metric Focus Ribbon */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-obsidian-border">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-slate-muted uppercase tracking-wider">{activeTrend.label}</h4>
            <span className="metric-chip">Trajectory Telemetry</span>
          </div>
          <div className="flex items-baseline gap-3 mt-1">
            <span className="text-3xl font-black tracking-tight text-white">
              {activeTrend.currentValue} <span className="text-base font-bold text-slate-muted">{activeTrend.unit}</span>
            </span>
            <div
              className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md ${
                activeTrend.trend === "down"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : activeTrend.trend === "up"
                  ? "bg-cyan-metric/10 text-cyan-metric border border-cyan-metric/20"
                  : "bg-slate-800 text-slate-muted"
              }`}
            >
              {activeTrend.trend === "down" ? (
                <TrendingDown className="h-3.5 w-3.5" />
              ) : activeTrend.trend === "up" ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <Minus className="h-3.5 w-3.5" />
              )}
              <span>
                {activeTrend.changeValue > 0 ? `+${activeTrend.changeValue}` : activeTrend.changeValue} {activeTrend.unit} ({activeTrend.changePct > 0 ? `+${activeTrend.changePct}` : activeTrend.changePct}%)
              </span>
            </div>
          </div>
        </div>

        {/* Start vs Current compare */}
        <div className="flex items-center gap-6 text-xs text-slate-muted">
          <div>
            <span className="block uppercase text-[10px] tracking-wider text-slate-muted">Starting</span>
            <span className="text-sm font-bold text-white">{activeTrend.startingValue} {activeTrend.unit}</span>
          </div>
          <div className="h-8 w-px bg-obsidian-border" />
          <div>
            <span className="block uppercase text-[10px] tracking-wider text-slate-muted">Check-ins</span>
            <span className="text-sm font-bold text-white">{activeTrend.history.length} logged</span>
          </div>
        </div>
      </div>

      {/* SVG Sparkline / Trend Graph */}
      <div className="relative rounded-xl border border-obsidian-border/60 bg-obsidian p-4 overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-44 overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#CCFF00" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={paddingX} y1={paddingY} x2={svgWidth - paddingX} y2={paddingY} stroke="#222733" strokeDasharray="3 3" />
          <line x1={paddingX} y1={svgHeight / 2} x2={svgWidth - paddingX} y2={svgHeight / 2} stroke="#222733" strokeDasharray="3 3" />
          <line x1={paddingX} y1={svgHeight - paddingY} x2={svgWidth - paddingX} y2={svgHeight - paddingY} stroke="#222733" strokeDasharray="3 3" />

          {/* Fill under line */}
          {points.length > 1 && (
            <polygon
              points={`${points[0].x},${svgHeight - paddingY} ${polylineStr} ${points[points.length - 1].x},${svgHeight - paddingY}`}
              fill="url(#trendGradient)"
            />
          )}

          {/* Main polyline */}
          {points.length > 1 ? (
            <polyline
              points={polylineStr}
              fill="none"
              stroke="#CCFF00"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}

          {/* Data points */}
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="4" fill="#0B0D10" stroke="#CCFF00" strokeWidth="2.5" />
              <text
                x={p.x}
                y={p.y - 10}
                fill="#8E95A5"
                fontSize="9"
                fontWeight="bold"
                textAnchor="middle"
              >
                {p.value}
              </text>
            </g>
          ))}
        </svg>

        {/* Date markers on X axis */}
        <div className="flex justify-between items-center text-[10px] font-bold text-slate-muted pt-2 px-4">
          <span>{history[0]?.date}</span>
          <span>{history[Math.floor(history.length / 2)]?.date}</span>
          <span>{history[history.length - 1]?.date}</span>
        </div>
      </div>
    </div>
  );
}
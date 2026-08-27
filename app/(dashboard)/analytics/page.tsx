"use client";

import React, { useState, useEffect } from "react";
import { AnalyticsSummaryPayload } from "@/lib/analytics/aggregator";
import { VolumeProgressionChart } from "@/components/analytics/VolumeProgressionChart";
import { CalorieDeficitChart } from "@/components/analytics/CalorieDeficitChart";
import { SleepCorrelationScatter } from "@/components/analytics/SleepCorrelationScatter";
import {
  BarChart3,
  Dumbbell,
  Flame,
  Moon,
  Download,
  Sparkles,
  TrendingUp,
  Scale,
} from "lucide-react";

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsSummaryPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "volume" | "nutrition" | "recovery">("all");
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const res = await fetch("/api/analytics/summary");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Failed to load analytics summary:", err);
      }
    }
    loadAnalytics();
  }, []);

  const handleExportCsv = () => {
    setExporting(true);
    window.location.href = "/api/analytics/export";
    setTimeout(() => setExporting(false), 1500);
  };

  if (!data) {
    return (
      <div className="p-12 text-center text-slate-muted text-xs animate-fade-in">
        Loading multi-dimensional athlete telemetry...
      </div>
    );
  }

  const { summaryStats } = data;

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header & Export Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="metric-chip">Advanced Biometric Aggregation</span>
            <span className="text-xs text-slate-muted">• Grounded Performance Science</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Telemetry Analytics</h1>
        </div>

        <button
          onClick={handleExportCsv}
          disabled={exporting}
          className="btn-volt text-xs px-4 py-2.5 flex items-center gap-2 cursor-pointer shadow-sm shadow-volt/20"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{exporting ? "Preparing Export..." : "Export Telemetry (CSV)"}</span>
        </button>
      </div>

      {/* 4-Column Metric Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-slate-muted text-xs font-bold">
            <Dumbbell className="h-3.5 w-3.5 text-volt" />
            <span>Total Tonnage</span>
          </div>
          <p className="text-2xl font-black text-white">{summaryStats.totalTonnageLiftedKg.toLocaleString()} kg</p>
          <span className="text-[10px] text-emerald-400 font-bold">Progressive Overload</span>
        </div>

        <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-slate-muted text-xs font-bold">
            <TrendingUp className="h-3.5 w-3.5 text-cyan-metric" />
            <span>Reps Tracked</span>
          </div>
          <p className="text-2xl font-black text-white">{summaryStats.totalRepsCompleted.toLocaleString()}</p>
          <span className="text-[10px] text-slate-muted font-bold">CV Pose Estimation</span>
        </div>

        <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-slate-muted text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>Avg Form Score</span>
          </div>
          <p className="text-2xl font-black text-emerald-400">{summaryStats.averageFormScore}%</p>
          <span className="text-[10px] text-emerald-400 font-bold">Olympic Depth Accuracy</span>
        </div>

        <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-slate-muted text-xs font-bold">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>Daily Deficit</span>
          </div>
          <p className="text-2xl font-black text-white">{summaryStats.averageDailyDeficitKcal} kcal</p>
          <span className="text-[10px] text-slate-muted font-bold">Safe Recomposition</span>
        </div>
      </div>

      {/* Metric Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-obsidian-border pb-3">
        {[
          { id: "all", label: "All Telemetry", icon: BarChart3 },
          { id: "volume", label: "Volume Progression", icon: Dumbbell },
          { id: "nutrition", label: "Energy Balance", icon: Flame },
          { id: "recovery", label: "Sleep Correlation", icon: Moon },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-volt text-obsidian shadow-sm shadow-volt/20"
                  : "border border-obsidian-border bg-obsidian text-slate-muted hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Analytics Charts Feed */}
      <div className="space-y-6">
        {(activeTab === "all" || activeTab === "volume") && (
          <VolumeProgressionChart data={data.volumeProgression} />
        )}

        {(activeTab === "all" || activeTab === "nutrition") && (
          <CalorieDeficitChart data={data.energyBalanceHistory} />
        )}

        {(activeTab === "all" || activeTab === "recovery") && (
          <SleepCorrelationScatter
            data={data.sleepPerformanceCorrelation}
            correlationText={summaryStats.correlationScoreText}
          />
        )}
      </div>
    </div>
  );
}
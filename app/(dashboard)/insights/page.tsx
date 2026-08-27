"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, BarChart2, Calendar, Dumbbell, Shield, RefreshCw } from "lucide-react";
import { WeeklySummaryCard } from "@/components/insights/WeeklySummaryCard";
import { WeeklyInsights } from "@/types/habits";

export default function InsightsPage() {
  const [insights, setInsights] = useState<WeeklyInsights | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchInsights = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/insights/weekly");
      const data = await res.json();
      if (res.ok && data.insights) {
        setInsights(data.insights);
      }
    } catch (err) {
      console.error("Failed to load insights:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="metric-chip">AI Performance Intelligence</span>
            <span className="text-xs text-slate-muted">•</span>
            <span className="text-xs font-bold text-volt">7-Day Aggregation</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Weekly Performance Insights</h1>
        </div>
      </div>

      {isLoading ? (
        <div className="card p-16 text-center space-y-4">
          <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-volt/10 text-volt">
            <Sparkles className="h-7 w-7 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">Aggregating Logged Data...</h3>
            <p className="text-xs text-slate-muted mt-1">
              Synthesizing meals, workouts, hydration, and sleep from the past 7 days
            </p>
          </div>
        </div>
      ) : insights ? (
        <WeeklySummaryCard insights={insights} onRefresh={fetchInsights} />
      ) : (
        <div className="card p-12 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-volt/10 text-volt">
            <BarChart2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-white">No weekly insights yet</h3>
            <p className="text-xs text-slate-muted mt-1">
              Log meals, workouts, and daily habits to generate your personalized weekly recap.
            </p>
          </div>
        </div>
      )}

      {/* Trust & Scientific Framing */}
      <div className="flex items-start gap-3 rounded-2xl border border-obsidian-border bg-obsidian-card p-4">
        <Shield className="h-4 w-4 shrink-0 text-slate-muted mt-0.5" />
        <p className="text-xs text-slate-muted leading-relaxed">
          <span className="font-semibold text-white">Anti-Hallucination Grounding:</span>{" "}
          Weekly performance summaries are constrained strictly to your recorded data points. Insights will never fabricate completed sets, calorie numbers, or sleep metrics.
        </p>
      </div>
    </div>
  );
}
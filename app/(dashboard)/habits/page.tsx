"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { CheckSquare, Flame, TrendingUp, Sparkles, Plus, ArrowRight } from "lucide-react";
import { HabitStreakWidget } from "@/components/habits/HabitStreakWidget";
import { MetricTrendChart } from "@/components/habits/MetricTrendChart";
import { HabitLog } from "@/types/habits";

export default function HabitsPage() {
  const [logs, setLogs] = useState<HabitLog[]>([]);
  const [currentStreak, setCurrentStreak] = useState<number>(5);
  const [todayLog, setTodayLog] = useState<HabitLog | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchHabits = async () => {
    try {
      const res = await fetch("/api/habits/log");
      const data = await res.json();
      if (res.ok) {
        setLogs(data.logs || []);
        setCurrentStreak(data.currentStreak || 5);
        setTodayLog(data.todayLog || null);
      }
    } catch (err) {
      console.error("Failed to fetch habits:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleUpdate = (updated: HabitLog) => {
    setTodayLog(updated);
    setLogs((prev) => {
      const idx = prev.findIndex((l) => l.logDate === updated.logDate);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = updated;
        return copy;
      }
      return [...prev, updated];
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="metric-chip">Daily Habit Tracker</span>
            <span className="text-xs text-slate-muted">•</span>
            <span className="text-xs font-bold text-volt">Streak Engine Active</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Habits & Progress Tracking</h1>
        </div>

        <Link
          href="/insights"
          className="btn-volt text-xs px-4 py-2.5 self-start sm:self-center"
        >
          <Sparkles className="h-4 w-4" /> View Weekly AI Summary
        </Link>
      </div>

      {/* Habit Streak & Quick Logger */}
      {todayLog && (
        <HabitStreakWidget
          initialLog={todayLog}
          currentStreak={currentStreak}
          onUpdate={handleUpdate}
        />
      )}

      {/* 7-Day Trend Visualizations */}
      {logs.length > 0 && <MetricTrendChart logs={logs} />}
    </div>
  );
}
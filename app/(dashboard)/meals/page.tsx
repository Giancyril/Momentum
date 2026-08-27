"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Camera, Plus, Flame, Dumbbell, Wheat, Droplet, CheckCircle2, AlertTriangle, Scale, Clock } from "lucide-react";

interface MockMealLog {
  id: string;
  mealType: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  time: string;
  imageUrl: string;
  totalCalories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  items: { name: string; grams: number; verified: boolean }[];
}

const SAMPLE_LOGS: MockMealLog[] = [
  {
    id: "m_1",
    mealType: "Breakfast",
    time: "08:15 AM",
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
    totalCalories: 520,
    proteinG: 38,
    carbsG: 58,
    fatG: 12,
    items: [
      { name: "Cooked Oatmeal", grams: 240, verified: true },
      { name: "Fresh Blueberries", grams: 60, verified: true },
      { name: "Whey Protein Powder", grams: 30, verified: true },
    ],
  },
  {
    id: "m_2",
    mealType: "Lunch",
    time: "01:20 PM",
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
    totalCalories: 680,
    proteinG: 58,
    carbsG: 62,
    fatG: 18,
    items: [
      { name: "Grilled Chicken Breast", grams: 200, verified: true },
      { name: "Steamed White Rice", grams: 180, verified: true },
      { name: "Roasted Broccoli", grams: 100, verified: true },
      { name: "Olive Oil Drizzle", grams: 10, verified: true },
    ],
  },
  {
    id: "m_3",
    mealType: "Dinner",
    time: "07:30 PM",
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
    totalCalories: 640,
    proteinG: 48,
    carbsG: 45,
    fatG: 22,
    items: [
      { name: "Grilled Salmon Fillet", grams: 180, verified: true },
      { name: "Baked Sweet Potato", grams: 150, verified: true },
      { name: "Steamed Asparagus", grams: 90, verified: true },
    ],
  },
];

export default function MealsPage() {
  const [logs, setLogs] = useState<MockMealLog[]>(SAMPLE_LOGS);

  const totalCalories = logs.reduce((sum, m) => sum + m.totalCalories, 0);
  const totalProtein = logs.reduce((sum, m) => sum + m.proteinG, 0);
  const totalCarbs = logs.reduce((sum, m) => sum + m.carbsG, 0);
  const totalFat = logs.reduce((sum, m) => sum + m.fatG, 0);

  const calorieTarget = 2400;
  const proteinTarget = 150;
  const calPct = Math.round((totalCalories / calorieTarget) * 100);

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="metric-chip">Nutrition Journal</span>
            <span className="text-xs text-slate-muted">•</span>
            <span className="text-xs font-bold text-volt">USDA FDC Grounded</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Today&apos;s Nutrition</h1>
        </div>

        <Link
          href="/meals/scan"
          className="btn-volt text-xs px-5 py-3 shadow-volt-glow self-start sm:self-center"
        >
          <Camera className="h-4 w-4" /> Scan Meal Photo
        </Link>
      </div>

      {/* Daily Nutrition Totals Banner */}
      <div className="card p-6 space-y-4 border-volt/30 bg-obsidian-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-obsidian-border pb-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-muted">
              Daily Caloric Intake
            </div>
            <div className="text-3xl font-black text-white mt-0.5">
              {totalCalories} <span className="text-sm font-normal text-slate-muted">/ {calorieTarget} kcal target</span>
            </div>
          </div>
          <div className="text-xs font-bold text-volt">
            {calPct}% of Daily Goal ({calorieTarget - totalCalories} kcal remaining)
          </div>
        </div>

        {/* 4 Macros Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded-2xl border border-obsidian-border bg-obsidian p-3">
            <div className="text-[10px] font-bold uppercase text-slate-muted">Protein</div>
            <div className="text-lg font-black text-volt mt-0.5">{totalProtein}g <span className="text-[10px] text-slate-muted">/ {proteinTarget}g</span></div>
          </div>
          <div className="rounded-2xl border border-obsidian-border bg-obsidian p-3">
            <div className="text-[10px] font-bold uppercase text-slate-muted">Carbs</div>
            <div className="text-lg font-black text-cyan-metric mt-0.5">{totalCarbs}g</div>
          </div>
          <div className="rounded-2xl border border-obsidian-border bg-obsidian p-3">
            <div className="text-[10px] font-bold uppercase text-slate-muted">Fat</div>
            <div className="text-lg font-black text-amber-400 mt-0.5">{totalFat}g</div>
          </div>
          <div className="rounded-2xl border border-obsidian-border bg-obsidian p-3">
            <div className="text-[10px] font-bold uppercase text-slate-muted">Meals Logged</div>
            <div className="text-lg font-black text-white mt-0.5">{logs.length} Meals</div>
          </div>
        </div>
      </div>

      {/* Logged Meals List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-muted">
            Today&apos;s Meal Entries
          </h2>
          <span className="text-xs text-slate-muted font-medium">
            Tap a meal to view itemized breakdown
          </span>
        </div>

        <div className="space-y-3">
          {logs.map((meal) => (
            <div
              key={meal.id}
              className="card p-5 space-y-3 hover:border-obsidian-hover transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <img
                    src={meal.imageUrl}
                    alt={meal.mealType}
                    className="h-14 w-14 rounded-2xl object-cover border border-obsidian-border shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-white">{meal.mealType}</span>
                      <span className="text-xs text-slate-muted flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {meal.time}
                      </span>
                    </div>
                    <div className="text-xs text-slate-muted mt-0.5">
                      {meal.items.map((i) => i.name).join(" • ")}
                    </div>
                  </div>
                </div>

                {/* Macro Pills */}
                <div className="flex items-center gap-3 text-xs self-end sm:self-center">
                  <div className="text-right">
                    <span className="font-black text-base text-white">{meal.totalCalories}</span>
                    <span className="text-[10px] text-slate-muted ml-0.5">kcal</span>
                  </div>
                  <div className="h-6 w-px bg-obsidian-border" />
                  <div className="text-[11px] text-slate-muted space-x-2">
                    <span><strong className="text-volt">{meal.proteinG}g</strong> P</span>
                    <span><strong className="text-cyan-metric">{meal.carbsG}g</strong> C</span>
                    <span><strong className="text-amber-400">{meal.fatG}g</strong> F</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
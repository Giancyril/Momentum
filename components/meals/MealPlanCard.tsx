"use client";

import { NormalizedMealDay } from "@/lib/nutrition/mealPlanNormalizer";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface Props {
  day: NormalizedMealDay;
  calorieTarget: number;
  proteinTarget: number;
  dayLabel?: string;
}

export function MealPlanCard({ day, calorieTarget, proteinTarget, dayLabel }: Props) {
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);

  const calPct = Math.min(100, Math.round((day.dailyTotals.calories / calorieTarget) * 100));
  const proPct = Math.min(100, Math.round((day.dailyTotals.proteinG / proteinTarget) * 100));

  return (
    <div className="card p-5 space-y-4">
      {/* Day header */}
      <div className="flex items-center justify-between">
        <h3 className="font-black text-white text-base" style={{ letterSpacing: "-0.02em" }}>
          {dayLabel ?? `Day ${day.dayNumber}`}
        </h3>
        <div className="flex gap-3 text-xs font-bold">
          <span className="text-volt">{day.dailyTotals.calories} kcal</span>
          <span className="text-slate-muted">{Math.round(day.dailyTotals.proteinG)}g P</span>
          <span className="text-slate-muted">{Math.round(day.dailyTotals.carbsG)}g C</span>
          <span className="text-slate-muted">{Math.round(day.dailyTotals.fatG)}g F</span>
        </div>
      </div>

      {/* Macro fill bars */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-muted w-14">Calories</span>
          <div className="flex-1 h-1.5 rounded-full bg-obsidian overflow-hidden">
            <div className="h-full rounded-full bg-volt transition-all" style={{ width: `${calPct}%` }} />
          </div>
          <span className="text-xs text-slate-muted w-8 text-right">{calPct}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-muted w-14">Protein</span>
          <div className="flex-1 h-1.5 rounded-full bg-obsidian overflow-hidden">
            <div className="h-full rounded-full bg-cyan-metric/70 transition-all" style={{ width: `${proPct}%` }} />
          </div>
          <span className="text-xs text-slate-muted w-8 text-right">{proPct}%</span>
        </div>
      </div>

      {/* Meals list */}
      <div className="space-y-2">
        {day.meals.map((meal) => {
          const key = `${day.dayNumber}-${meal.mealType}`;
          const isOpen = expandedMeal === key;
          return (
            <div key={key} className="rounded-xl border border-obsidian-border bg-obsidian overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-obsidian-hover transition cursor-pointer"
                onClick={() => setExpandedMeal(isOpen ? null : key)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{meal.mealTypeEmoji}</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-muted">{meal.mealTypeLabel}</p>
                    <p className="text-sm font-semibold text-white">{meal.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-bold text-volt">{meal.calories} kcal</span>
                  {isOpen ? <ChevronUp className="h-3.5 w-3.5 text-slate-muted" /> : <ChevronDown className="h-3.5 w-3.5 text-slate-muted" />}
                </div>
              </button>
              {isOpen && (
                <div className="border-t border-obsidian-border px-4 py-3 space-y-3 animate-fade-in">
                  <p className="text-xs text-slate-muted">{meal.description}</p>
                  <div className="flex gap-4 text-xs font-bold">
                    <span className="text-white">{meal.proteinG}g protein</span>
                    <span className="text-slate-muted">{meal.carbsG}g carbs</span>
                    <span className="text-slate-muted">{meal.fatG}g fat</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-muted mb-1.5">Ingredients</p>
                    <ul className="space-y-0.5">
                      {meal.ingredients.map((ing, i) => (
                        <li key={i} className="text-xs text-slate-muted flex items-start gap-1.5">
                          <span className="text-volt mt-0.5">·</span>{ing}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-xs text-volt/70 italic">{meal.portionNote}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
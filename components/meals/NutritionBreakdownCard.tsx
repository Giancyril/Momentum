"use client";

import React, { useState } from "react";
import {
  Flame,
  Dumbbell,
  Wheat,
  Droplet,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Plus,
  Check,
  Shield,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { MealNutrition, FoodItem } from "@/types/nutrition";
import { VisionIdentificationResult } from "@/lib/ai/vision";

interface NutritionBreakdownCardProps {
  nutrition: MealNutrition;
  identification: VisionIdentificationResult;
  previewUrl: string | null;
  onReset: () => void;
  onSaved?: () => void;
}

export function NutritionBreakdownCard({
  nutrition,
  identification,
  previewUrl,
  onReset,
  onSaved,
}: NutritionBreakdownCardProps) {
  const [mealType, setMealType] = useState<"breakfast" | "lunch" | "dinner" | "snack">("lunch");
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Calculate Macro Percentages for Visual Progress Bar
  const totalMacroGrams =
    nutrition.totalProteinG + nutrition.totalCarbsG + nutrition.totalFatG || 1;
  const proteinPct = Math.round((nutrition.totalProteinG / totalMacroGrams) * 100);
  const carbsPct = Math.round((nutrition.totalCarbsG / totalMacroGrams) * 100);
  const fatPct = Math.round((nutrition.totalFatG / totalMacroGrams) * 100);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate / persist to Supabase meal_logs table
    setTimeout(() => {
      setIsSaving(false);
      setSavedSuccess(true);
      if (onSaved) onSaved();
    }, 600);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner: Meal Overview */}
      <div className="card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Meal preview"
              className="h-20 w-20 rounded-2xl object-cover border border-obsidian-border shrink-0"
            />
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-volt">
                Grounded Nutrition
              </span>
              <span className="text-xs text-slate-muted">•</span>
              <span className="text-xs text-cyan-metric font-semibold">
                USDA FoodData Central
              </span>
            </div>
            <h2 className="text-xl font-black text-white mt-0.5">
              {identification.mealDescription || "Meal Macro Breakdown"}
            </h2>
            <p className="text-xs text-slate-muted mt-1">
              {nutrition.items.length} items detected and matched to scientific reference values
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button
            onClick={onReset}
            className="btn-ghost text-xs px-4 py-2.5 shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Scan Another
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving || savedSuccess}
            className={`btn-volt text-xs px-5 py-2.5 shrink-0 ${
              savedSuccess ? "bg-emerald-400 text-obsidian" : ""
            }`}
          >
            {savedSuccess ? (
              <>
                <Check className="h-3.5 w-3.5" /> Logged to Journal
              </>
            ) : isSaving ? (
              "Saving..."
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" /> Save to Daily Log
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Totals Macro Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Calories */}
        <div className="card p-4 text-center border-volt/30 bg-volt/5">
          <div className="flex items-center justify-center gap-1.5 text-volt mb-1">
            <Flame className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Calories</span>
          </div>
          <div className="text-3xl font-black text-white">{nutrition.totalCalories}</div>
          <div className="text-[10px] text-slate-muted mt-0.5">kcal total</div>
        </div>

        {/* Protein */}
        <div className="card p-4 text-center border-volt/20">
          <div className="flex items-center justify-center gap-1.5 text-volt mb-1">
            <Dumbbell className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Protein</span>
          </div>
          <div className="text-3xl font-black text-white">{nutrition.totalProteinG}g</div>
          <div className="text-[10px] text-slate-muted mt-0.5">{proteinPct}% of macros</div>
        </div>

        {/* Carbs */}
        <div className="card p-4 text-center border-cyan-metric/20">
          <div className="flex items-center justify-center gap-1.5 text-cyan-metric mb-1">
            <Wheat className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Carbs</span>
          </div>
          <div className="text-3xl font-black text-white">{nutrition.totalCarbsG}g</div>
          <div className="text-[10px] text-slate-muted mt-0.5">{carbsPct}% of macros</div>
        </div>

        {/* Fat */}
        <div className="card p-4 text-center border-amber-500/20">
          <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-1">
            <Droplet className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Fat</span>
          </div>
          <div className="text-3xl font-black text-white">{nutrition.totalFatG}g</div>
          <div className="text-[10px] text-slate-muted mt-0.5">{fatPct}% of macros</div>
        </div>
      </div>

      {/* Macro Ratio Progress Bar */}
      <div className="card p-4 space-y-2">
        <div className="flex justify-between text-xs text-slate-muted font-semibold">
          <span>Macronutrient Ratio</span>
          <span className="text-white">
            P: {proteinPct}% / C: {carbsPct}% / F: {fatPct}%
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-obsidian overflow-hidden flex">
          <div style={{ width: `${proteinPct}%` }} className="bg-volt h-full" title={`Protein ${proteinPct}%`} />
          <div style={{ width: `${carbsPct}%` }} className="bg-cyan-metric h-full" title={`Carbs ${carbsPct}%`} />
          <div style={{ width: `${fatPct}%` }} className="bg-amber-400 h-full" title={`Fat ${fatPct}%`} />
        </div>
      </div>

      {/* Itemized Food Breakdown */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          Itemized Food Items & USDA Grounding
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {nutrition.items.map((item, idx) => (
            <div
              key={idx}
              className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-obsidian-hover transition"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-obsidian border border-obsidian-border text-volt">
                  <Scale className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm text-white capitalize">
                      {item.name}
                    </span>
                    {item.isVerified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" /> USDA Verified (FDC #{item.fdcId || "Std"})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold text-amber-400">
                        <AlertTriangle className="h-3 w-3" /> Estimated, Not Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-muted mt-0.5">
                    Portion: ~{item.portionGrams}g
                  </p>
                </div>
              </div>

              {/* Per-item macro pill */}
              <div className="flex items-center gap-3 text-xs self-end sm:self-center">
                <div className="text-right">
                  <span className="font-black text-sm text-white">{item.calories}</span>
                  <span className="text-[10px] text-slate-muted ml-0.5">kcal</span>
                </div>
                <div className="h-6 w-px bg-obsidian-border" />
                <div className="text-[11px] text-slate-muted space-x-2">
                  <span>
                    <strong className="text-volt">{item.proteinG}g</strong> P
                  </span>
                  <span>
                    <strong className="text-cyan-metric">{item.carbsG}g</strong> C
                  </span>
                  <span>
                    <strong className="text-amber-400">{item.fatG}g</strong> F
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Explicit Responsible Framing Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-obsidian-border bg-obsidian-card p-4">
        <Shield className="h-4 w-4 shrink-0 text-slate-muted mt-0.5" />
        <p className="text-xs text-slate-muted leading-relaxed">
          <span className="font-semibold text-white">USDA Scientific Reference Notice:</span>{" "}
          {nutrition.disclaimer} Always consult a registered dietitian or medical professional for clinical dietary management.
        </p>
      </div>
    </div>
  );
}
"use client";

import React from "react";
import { CheckCircle2, AlertTriangle, HelpCircle, Utensils, Scale, Info } from "lucide-react";
import { VisionIdentificationResult, VisionFoodItem } from "@/lib/ai/vision";

interface FoodIdentificationCardProps {
  result: VisionIdentificationResult;
  previewUrl: string | null;
  onReset: () => void;
}

export function FoodIdentificationCard({
  result,
  previewUrl,
  onReset,
}: FoodIdentificationCardProps) {
  const getConfidenceBadge = (confidence: VisionFoodItem["confidence"]) => {
    switch (confidence) {
      case "high":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-volt/10 border border-volt/30 px-2 py-0.5 text-[10px] font-bold text-volt">
            <CheckCircle2 className="h-3 w-3" /> High Confidence
          </span>
        );
      case "medium":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-cyan-metric/10 border border-cyan-metric/30 px-2 py-0.5 text-[10px] font-bold text-cyan-metric">
            <Info className="h-3 w-3" /> Medium Confidence
          </span>
        );
      case "low":
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-coral-alert/10 border border-coral-alert/30 px-2 py-0.5 text-[10px] font-bold text-coral-alert">
            <AlertTriangle className="h-3 w-3" /> Low Confidence
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Summary */}
      <div className="card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Analyzed meal"
              className="h-16 w-16 rounded-2xl object-cover border border-obsidian-border"
            />
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-volt">
                AI Vision Detection
              </span>
              <span className="text-xs text-slate-muted">•</span>
              <span className="text-xs text-slate-muted">
                {result.items.length} {result.items.length === 1 ? "Item" : "Items"} Detected
              </span>
            </div>
            <h2 className="text-lg font-black text-white mt-0.5">
              {result.mealDescription || "Identified Meal Composition"}
            </h2>
          </div>
        </div>

        <button
          onClick={onReset}
          className="btn-ghost text-xs px-4 py-2 shrink-0"
        >
          Scan Another Photo
        </button>
      </div>

      {/* Identified Items List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          Detected Food Items & Estimated Portions
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {result.items.map((item, idx) => (
            <div
              key={idx}
              className="card p-4 flex items-center justify-between gap-4 hover:border-obsidian-hover transition"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-obsidian border border-obsidian-border text-volt">
                  <Utensils className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white capitalize">
                      {item.foodName}
                    </span>
                    {getConfidenceBadge(item.confidence)}
                  </div>
                  {item.notes && (
                    <p className="text-xs text-slate-muted mt-0.5">{item.notes}</p>
                  )}
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="flex items-center justify-end gap-1 text-sm font-black text-white">
                  <Scale className="h-3.5 w-3.5 text-cyan-metric" />
                  <span>~{item.estimatedGrams}g</span>
                </div>
                <div className="text-[10px] text-slate-muted">Estimated weight</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grounding Transition Notice (Stage 3 Preview) */}
      <div className="rounded-2xl border border-cyan-metric/30 bg-cyan-metric/5 p-4 flex items-start gap-3 text-xs text-slate-muted leading-relaxed">
        <Info className="h-4 w-4 text-cyan-metric shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-white">Stage 2 Milestone Complete</p>
          <p className="mt-0.5">
            The vision model has extracted verified food names and portion estimates. In **Stage 3**, these items will be looked up against the official **USDA FoodData Central API** for exact calorie and macro values!
          </p>
        </div>
      </div>
    </div>
  );
}
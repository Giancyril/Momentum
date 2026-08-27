"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { MealPhotoUploader } from "@/components/meals/MealPhotoUploader";
import { NutritionBreakdownCard } from "@/components/meals/NutritionBreakdownCard";
import { VisionIdentificationResult } from "@/lib/ai/vision";
import { MealNutrition } from "@/types/nutrition";

export default function MealScanPage() {
  const [analysisResult, setAnalysisResult] = useState<VisionIdentificationResult | null>(null);
  const [groundedNutrition, setGroundedNutrition] = useState<MealNutrition | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysisComplete = (
    identification: VisionIdentificationResult,
    nutrition: MealNutrition,
    imagePreview: string
  ) => {
    setAnalysisResult(identification);
    setGroundedNutrition(nutrition);
    setPreviewUrl(imagePreview);
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setGroundedNutrition(null);
    setPreviewUrl(null);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/meals"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-muted hover:text-white transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Meal Log
        </Link>
        <span className="metric-chip">USDA Grounded Nutrition</span>
      </div>

      <div>
        <h1 className="text-3xl font-black tracking-tight">Scan Your Meal</h1>
        <p className="text-sm text-slate-muted mt-1">
          Take a photo or upload an image for AI food detection grounded in USDA reference values.
        </p>
      </div>

      {!analysisResult || !groundedNutrition ? (
        <MealPhotoUploader
          onAnalysisComplete={handleAnalysisComplete}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
        />
      ) : (
        <NutritionBreakdownCard
          nutrition={groundedNutrition}
          identification={analysisResult}
          previewUrl={previewUrl}
          onReset={handleReset}
        />
      )}

      {/* Trust & Medical Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-obsidian-border bg-obsidian-card p-4">
        <Shield className="h-4 w-4 shrink-0 text-slate-muted mt-0.5" />
        <p className="text-xs text-slate-muted leading-relaxed">
          <span className="font-semibold text-white">Responsible AI Notice:</span>{" "}
          Nutritional values are calculated by scaling official USDA FoodData Central reference values by visual portion weights. Actual values may vary based on oil, sauces, cooking methods, and individual brand recipes. Use as an informative guide, not strict clinical nutritional prescription.
        </p>
      </div>
    </div>
  );
}
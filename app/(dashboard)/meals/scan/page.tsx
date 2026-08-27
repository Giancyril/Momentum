"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Shield } from "lucide-react";
import { MealPhotoUploader } from "@/components/meals/MealPhotoUploader";
import { FoodIdentificationCard } from "@/components/meals/FoodIdentificationCard";
import { VisionIdentificationResult } from "@/lib/ai/vision";

export default function MealScanPage() {
  const [analysisResult, setAnalysisResult] = useState<VisionIdentificationResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysisComplete = (
    result: VisionIdentificationResult,
    imagePreview: string
  ) => {
    setAnalysisResult(result);
    setPreviewUrl(imagePreview);
  };

  const handleReset = () => {
    setAnalysisResult(null);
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
        <span className="metric-chip">Stage 2: Vision Detection</span>
      </div>

      <div>
        <h1 className="text-3xl font-black tracking-tight">Scan Your Meal</h1>
        <p className="text-sm text-slate-muted mt-1">
          Take a photo or upload an image to identify ingredients and portions.
        </p>
      </div>

      {!analysisResult ? (
        <MealPhotoUploader
          onAnalysisComplete={handleAnalysisComplete}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
        />
      ) : (
        <FoodIdentificationCard
          result={analysisResult}
          previewUrl={previewUrl}
          onReset={handleReset}
        />
      )}

      {/* Trust & Medical Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-obsidian-border bg-obsidian-card p-4">
        <Shield className="h-4 w-4 shrink-0 text-slate-muted mt-0.5" />
        <p className="text-xs text-slate-muted leading-relaxed">
          <span className="font-semibold text-white">Responsible AI Notice:</span>{" "}
          Visual portion estimation and food detection are AI-assisted approximations. Lighting, angle, and hidden ingredients (like oils and dressings) may affect estimates. Use for general tracking, not strict clinical nutritional prescription.
        </p>
      </div>
    </div>
  );
}
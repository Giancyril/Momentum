"use client";

import React, { useState, useRef } from "react";
import { Camera, Upload, Sparkles, AlertCircle } from "lucide-react";
import { VisionIdentificationResult } from "@/lib/ai/vision";
import { MealNutrition } from "@/types/nutrition";
import { groundFoodItems } from "@/lib/nutrition/matcher";

interface MealPhotoUploaderProps {
  onAnalysisComplete: (
    identification: VisionIdentificationResult,
    nutrition: MealNutrition,
    previewUrl: string
  ) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export function MealPhotoUploader({
  onAnalysisComplete,
  isLoading,
  setIsLoading,
}: MealPhotoUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (JPEG, PNG, or WebP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image file size must be under 10MB.");
      return;
    }

    setError(null);
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("photo", file);

      const res = await fetch("/api/meals/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze meal photo");
      }

      if (data.identification.cannotAnalyze) {
        throw new Error(data.identification.cannotAnalyzeReason || "Could not analyze photo");
      }

      onAnalysisComplete(data.identification, data.nutrition, objectUrl);
    } catch (err: any) {
      setError(err.message || "Failed to analyze meal image");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDemoPhoto = async (sampleName: string, items: any[]) => {
    setIsLoading(true);
    setError(null);
    const mockPreview = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";
    setPreview(mockPreview);

    try {
      const identification: VisionIdentificationResult = {
        items,
        mealDescription: `Sample: ${sampleName}`,
        analysisConfidence: "high",
        cannotAnalyze: false,
      };
      const nutrition = await groundFoodItems(items);

      setTimeout(() => {
        onAnalysisComplete(identification, nutrition, mockPreview);
        setIsLoading(false);
      }, 700);
    } catch (err: any) {
      setError("Failed to ground sample meal: " + err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Box */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => !isLoading && fileInputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-10 text-center transition cursor-pointer overflow-hidden ${
          dragActive
            ? "border-volt bg-volt/5"
            : "border-obsidian-border bg-obsidian-card hover:border-volt/50"
        } ${isLoading ? "pointer-events-none opacity-80" : ""}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic"
          capture="environment"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        {isLoading ? (
          <div className="py-6 space-y-4 text-center">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-volt/10 text-volt">
              <Sparkles className="h-8 w-8 animate-pulse" />
              <div className="absolute -inset-1 rounded-2xl border border-volt/30 animate-ping" />
            </div>
            <div>
              <p className="font-bold text-base text-white">Analyzing & Grounding Nutrition...</p>
              <p className="text-xs text-slate-muted mt-1">
                Matching detected ingredients against USDA FoodData Central reference values
              </p>
            </div>
          </div>
        ) : preview ? (
          <div className="space-y-4">
            <div className="relative mx-auto h-48 w-64 overflow-hidden rounded-2xl border border-obsidian-border">
              <img
                src={preview}
                alt="Meal preview"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-xs font-semibold text-volt">
              Click or drag another image to re-analyze
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-volt/10 text-volt">
              <Camera className="h-7 w-7" />
            </div>
            <div>
              <p className="font-bold text-base text-white">
                Snap or upload a photo of your meal
              </p>
              <p className="text-xs text-slate-muted mt-1">
                Drag and drop JPEG, PNG, or WebP up to 10MB
              </p>
            </div>
            <button
              type="button"
              className="btn-volt text-xs px-5 py-2.5 mx-auto pointer-events-none"
            >
              <Upload className="h-3.5 w-3.5" /> Choose Image
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-coral-alert/30 bg-coral-alert/10 p-4 text-xs text-coral-alert">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Meal Analysis Note</p>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Quick Test Demo Meals */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
          Or try a sample meal test:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            disabled={isLoading}
            onClick={() =>
              handleDemoPhoto("Grilled Chicken Salad", [
                { foodName: "grilled chicken breast", estimatedGrams: 180, confidence: "high", notes: "skinless, sliced" },
                { foodName: "mixed salad greens", estimatedGrams: 90, confidence: "high", notes: "spinach and romaine" },
                { foodName: "avocado slices", estimatedGrams: 50, confidence: "high", notes: "fresh sliced" },
                { foodName: "olive oil vinaigrette", estimatedGrams: 20, confidence: "medium", notes: "light drizzle" },
              ])
            }
            className="rounded-2xl border border-obsidian-border bg-obsidian-card p-3 text-left hover:border-volt/40 transition cursor-pointer disabled:opacity-50"
          >
            <div className="font-bold text-xs text-white">🥗 Chicken & Avocado Salad</div>
            <div className="text-[10px] text-slate-muted mt-0.5">4 items (180g chicken, 50g avocado)</div>
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={() =>
              handleDemoPhoto("Salmon, Rice & Asparagus", [
                { foodName: "grilled salmon fillet", estimatedGrams: 200, confidence: "high", notes: "seasoned fillet" },
                { foodName: "cooked brown rice", estimatedGrams: 160, confidence: "high", notes: "1 cup equivalent" },
                { foodName: "steamed asparagus", estimatedGrams: 85, confidence: "high", notes: "trimmed spears" },
              ])
            }
            className="rounded-2xl border border-obsidian-border bg-obsidian-card p-3 text-left hover:border-volt/40 transition cursor-pointer disabled:opacity-50"
          >
            <div className="font-bold text-xs text-white">🐟 Salmon & Brown Rice</div>
            <div className="text-[10px] text-slate-muted mt-0.5">3 items (200g salmon, 160g rice)</div>
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={() =>
              handleDemoPhoto("Oatmeal & Berries", [
                { foodName: "cooked oatmeal", estimatedGrams: 240, confidence: "high", notes: "rolled oats" },
                { foodName: "fresh blueberries", estimatedGrams: 60, confidence: "high", notes: "whole berries" },
                { foodName: "whey protein powder", estimatedGrams: 30, confidence: "medium", notes: "mixed into oats" },
              ])
            }
            className="rounded-2xl border border-obsidian-border bg-obsidian-card p-3 text-left hover:border-volt/40 transition cursor-pointer disabled:opacity-50"
          >
            <div className="font-bold text-xs text-white">🥣 Protein Oatmeal Bowl</div>
            <div className="text-[10px] text-slate-muted mt-0.5">3 items (240g oats, berries, protein)</div>
          </button>
        </div>
      </div>
    </div>
  );
}
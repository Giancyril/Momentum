"use client";

import React, { useState, useEffect } from "react";
import { BodyMeasurement, UnitSystem } from "@/types/body";
import { calculateMeasurementTrends } from "@/lib/analytics/measurementTrends";
import { MeasurementLogForm } from "@/components/body/MeasurementLogForm";
import { BodyTrendChart } from "@/components/body/BodyTrendChart";
import { Ruler, Sparkles, SlidersHorizontal, Camera, ShieldCheck, ArrowRight } from "lucide-react";

export default function BodyTrackingPage() {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("metric");
  const [measurements, setMeasurements] = useState<BodyMeasurement[]>([]);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [loading, setLoading] = useState(true);

  const fetchMeasurements = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/body/measurements");
      const data = await res.json();
      if (data.measurements) {
        setMeasurements(data.measurements);
      }
    } catch (err) {
      console.error("Failed to load measurements:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeasurements();
  }, []);

  const handleNewMeasurement = (newM: BodyMeasurement) => {
    setMeasurements((prev) => [...prev, newM]);
  };

  const trends = calculateMeasurementTrends(measurements, unitSystem);

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header with Unit Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="metric-chip">Body Composition Telemetry</span>
            <span className="text-xs text-slate-muted">• Grounded Progress Tracking</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Body Measurements & Progress</h1>
        </div>

        {/* Metric / Imperial toggle */}
        <div className="inline-flex rounded-xl border border-obsidian-border bg-obsidian-card p-1">
          <button
            onClick={() => setUnitSystem("metric")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              unitSystem === "metric"
                ? "bg-volt text-obsidian shadow-sm shadow-volt/20"
                : "text-slate-muted hover:text-white"
            }`}
          >
            Metric (kg/cm)
          </button>
          <button
            onClick={() => setUnitSystem("imperial")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              unitSystem === "imperial"
                ? "bg-volt text-obsidian shadow-sm shadow-volt/20"
                : "text-slate-muted hover:text-white"
            }`}
          >
            Imperial (lbs/in)
          </button>
        </div>
      </div>

      {/* Log Form */}
      <MeasurementLogForm unitSystem={unitSystem} onLogged={handleNewMeasurement} />

      {/* Trend Graph & Analytics */}
      <BodyTrendChart trends={trends} />

      {/* Interactive Transformation Visualizer (Simulated Silhouette Comparison) */}
      <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-metric/10 border border-cyan-metric/20 text-cyan-metric">
              <Camera className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Visual Progress Timeline</h3>
              <p className="text-xs text-slate-muted">Side-by-side progression analysis (Aug 1 vs Aug 27)</p>
            </div>
          </div>
          <span className="text-xs font-bold text-volt">Slider: {sliderPosition}%</span>
        </div>

        {/* Visual Comparison Split Canvas */}
        <div className="relative h-64 w-full rounded-2xl border border-obsidian-border bg-obsidian overflow-hidden select-none">
          {/* Baseline Side (Aug 1) */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-obsidian to-obsidian-card">
            <div className="text-center space-y-2 opacity-60">
              <div className="h-32 w-20 mx-auto rounded-2xl border-2 border-slate-700 bg-slate-900/40 flex items-center justify-center">
                <span className="text-xs font-black text-slate-muted">82.5 kg<br/>18.2% BF</span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-muted">Baseline: Aug 1</p>
            </div>
          </div>

          {/* Current Side (Aug 27) with Clip Path */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-obsidian-card to-obsidian border-r-2 border-volt"
            style={{ width: `${sliderPosition}%` }}
          >
            <div className="text-center space-y-2">
              <div className="h-32 w-20 mx-auto rounded-2xl border-2 border-volt/60 bg-volt/5 flex items-center justify-center shadow-lg shadow-volt/10">
                <span className="text-xs font-black text-volt">80.2 kg<br/>16.2% BF</span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-volt">Current: Aug 27 (-2.3kg)</p>
            </div>
          </div>

          {/* Draggable Divider Slider */}
          <input
            type="range"
            min="10"
            max="90"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />

          <div
            className="absolute top-0 bottom-0 pointer-events-none flex items-center justify-center"
            style={{ left: `calc(${sliderPosition}% - 12px)` }}
          >
            <div className="h-7 w-7 rounded-full bg-volt text-obsidian flex items-center justify-center shadow-md font-bold text-xs">
              ↔
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-muted text-center">
          Drag slider left or right to compare your baseline posture and body composition against current progress.
        </p>
      </div>
    </div>
  );
}
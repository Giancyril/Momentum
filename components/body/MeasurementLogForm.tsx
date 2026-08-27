"use client";

import React, { useState } from "react";
import { BodyMeasurement, UnitSystem } from "@/types/body";
import { lbsToKg, inchesToCm } from "@/lib/analytics/measurementTrends";
import { PlusCircle, Loader2, CheckCircle2, Ruler } from "lucide-react";

interface Props {
  unitSystem: UnitSystem;
  onLogged: (newMeasurement: BodyMeasurement) => void;
}

export function MeasurementLogForm({ unitSystem, onLogged }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form states in active unit system
  const [measuredAt, setMeasuredAt] = useState(new Date().toISOString().split("T")[0]);
  const [weight, setWeight] = useState<string>("");
  const [bodyFat, setBodyFat] = useState<string>("");
  const [waist, setWaist] = useState<string>("");
  const [chest, setChest] = useState<string>("");
  const [hips, setHips] = useState<string>("");
  const [arm, setArm] = useState<string>("");
  const [thigh, setThigh] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Convert to canonical metric units for database storage
    const weightKg = weight ? (unitSystem === "imperial" ? lbsToKg(parseFloat(weight)) : parseFloat(weight)) : null;
    const bodyFatPct = bodyFat ? parseFloat(bodyFat) : null;
    const waistCm = waist ? (unitSystem === "imperial" ? inchesToCm(parseFloat(waist)) : parseFloat(waist)) : null;
    const chestCm = chest ? (unitSystem === "imperial" ? inchesToCm(parseFloat(chest)) : parseFloat(chest)) : null;
    const hipsCm = hips ? (unitSystem === "imperial" ? inchesToCm(parseFloat(hips)) : parseFloat(hips)) : null;
    const armCm = arm ? (unitSystem === "imperial" ? inchesToCm(parseFloat(arm)) : parseFloat(arm)) : null;
    const thighCm = thigh ? (unitSystem === "imperial" ? inchesToCm(parseFloat(thigh)) : parseFloat(thigh)) : null;

    const payload: BodyMeasurement = {
      measuredAt,
      weightKg,
      bodyFatPct,
      waistCm,
      chestCm,
      hipsCm,
      leftArmCm: armCm,
      rightArmCm: armCm,
      leftThighCm: thighCm,
      rightThighCm: thighCm,
      notes: notes || undefined,
    };

    try {
      const res = await fetch("/api/body/measurements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSuccess(true);
        onLogged(payload);
        setTimeout(() => {
          setSuccess(false);
          setIsOpen(false);
          setWeight("");
          setBodyFat("");
          setWaist("");
          setChest("");
          setHips("");
          setArm("");
          setThigh("");
          setNotes("");
        }, 1200);
      }
    } catch (err) {
      console.error("Failed to log measurement:", err);
    } finally {
      setLoading(false);
    }
  };

  const wUnit = unitSystem === "imperial" ? "lbs" : "kg";
  const lenUnit = unitSystem === "imperial" ? "in" : "cm";

  return (
    <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt/10 border border-volt/20 text-volt">
            <Ruler className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-white">Log Body Measurements</h3>
            <p className="text-xs text-slate-muted">Record weight, body fat %, and tape circumferences</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="btn-ghost text-xs px-4 py-2"
        >
          {isOpen ? "Close Form" : "New Check-In"}
        </button>
      </div>

      {isOpen && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 pt-6 border-t border-obsidian-border animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Date</label>
              <input
                type="date"
                value={measuredAt}
                onChange={(e) => setMeasuredAt(e.target.value)}
                required
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>

            {/* Weight */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Weight ({wUnit})</label>
              <input
                type="number"
                step="0.1"
                placeholder={unitSystem === "imperial" ? "175.5" : "79.5"}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>

            {/* Body Fat % */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Body Fat (%)</label>
              <input
                type="number"
                step="0.1"
                placeholder="15.5"
                value={bodyFat}
                onChange={(e) => setBodyFat(e.target.value)}
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {/* Waist */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Waist ({lenUnit})</label>
              <input
                type="number"
                step="0.1"
                placeholder={unitSystem === "imperial" ? "32.5" : "82.5"}
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3 py-2 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>

            {/* Chest */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Chest ({lenUnit})</label>
              <input
                type="number"
                step="0.1"
                placeholder={unitSystem === "imperial" ? "41.0" : "104.0"}
                value={chest}
                onChange={(e) => setChest(e.target.value)}
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3 py-2 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>

            {/* Hips */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Hips ({lenUnit})</label>
              <input
                type="number"
                step="0.1"
                placeholder={unitSystem === "imperial" ? "38.0" : "97.0"}
                value={hips}
                onChange={(e) => setHips(e.target.value)}
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3 py-2 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>

            {/* Arm */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Arm ({lenUnit})</label>
              <input
                type="number"
                step="0.1"
                placeholder={unitSystem === "imperial" ? "15.0" : "38.0"}
                value={arm}
                onChange={(e) => setArm(e.target.value)}
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3 py-2 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>

            {/* Thigh */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Thigh ({lenUnit})</label>
              <input
                type="number"
                step="0.1"
                placeholder={unitSystem === "imperial" ? "24.0" : "60.0"}
                value={thigh}
                onChange={(e) => setThigh(e.target.value)}
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3 py-2 text-xs font-bold text-white outline-none focus:border-volt transition"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Athlete Notes</label>
            <input
              type="text"
              placeholder="Fasted morning weigh-in, feeling energetic and recovered..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-xs text-white placeholder-slate-muted outline-none focus:border-volt transition"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between pt-2">
            {success ? (
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> Check-in saved successfully!
              </div>
            ) : <div />}

            <button
              type="submit"
              disabled={loading}
              className="btn-volt px-6 py-2.5 text-xs font-bold"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <PlusCircle className="h-3.5 w-3.5" /> Save Check-In
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
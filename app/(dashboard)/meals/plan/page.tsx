"use client";

import { useState } from "react";
import { MealPlanCard } from "@/components/meals/MealPlanCard";
import { NormalizedMealDay } from "@/lib/nutrition/mealPlanNormalizer";
import { Utensils, Loader2, CalendarDays, Calendar, Zap } from "lucide-react";

const DIETARY_OPTIONS = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "High-Protein", "Low-Carb", "Mediterranean"];

export default function MealPlanPage() {
  const [planType, setPlanType] = useState<"day" | "week">("day");
  const [calorieTarget, setCalorieTarget] = useState(2200);
  const [proteinTarget, setProteinTarget] = useState(150);
  const [carbsTarget, setCarbsTarget] = useState(250);
  const [fatTarget, setFatTarget] = useState(70);
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<{ days: NormalizedMealDay[]; accuracyScore: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const togglePref = (pref: string) =>
    setSelectedPrefs((prev) => prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      const res = await fetch("/api/meals/plan/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          calorieTarget, proteinTargetG: proteinTarget,
          carbsTargetG: carbsTarget, fatTargetG: fatTarget,
          dietaryPreferences: selectedPrefs, planType,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Generation failed");
      setPlan(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight" style={{ letterSpacing: "-0.03em" }}>AI Meal Plan Generator</h1>
        <p className="text-sm text-slate-muted mt-1">GPT-4o builds a macro-balanced plan; every meal grounded in USDA nutritional science.</p>
      </div>

      {/* Config card */}
      <div className="card p-6 space-y-6">
        {/* Plan type toggle */}
        <div className="flex gap-3">
          {(["day", "week"] as const).map((t) => (
            <button key={t} onClick={() => setPlanType(t)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition ${planType === t ? "bg-volt text-obsidian" : "border border-obsidian-border text-slate-muted hover:border-volt hover:text-volt"}`}>
              {t === "day" ? <Calendar className="h-4 w-4" /> : <CalendarDays className="h-4 w-4" />}
              {t === "day" ? "One Day" : "Full Week"}
            </button>
          ))}
        </div>

        {/* Macro targets */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Calories", value: calorieTarget, setter: setCalorieTarget, unit: "kcal", min: 1200, max: 5000, step: 50 },
            { label: "Protein", value: proteinTarget, setter: setProteinTarget, unit: "g", min: 50, max: 300, step: 5 },
            { label: "Carbs", value: carbsTarget, setter: setCarbsTarget, unit: "g", min: 50, max: 600, step: 5 },
            { label: "Fat", value: fatTarget, setter: setFatTarget, unit: "g", min: 20, max: 200, step: 5 },
          ].map(({ label, value, setter, unit, min, max, step }) => (
            <div key={label} className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">{label}</label>
              <div className="flex items-center gap-2 rounded-xl border border-obsidian-border bg-obsidian px-3 py-2">
                <input type="number" value={value} min={min} max={max} step={step}
                  onChange={(e) => setter(Number(e.target.value))}
                  className="w-full bg-transparent text-sm font-bold text-white outline-none" />
                <span className="text-xs text-slate-muted shrink-0">{unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dietary preferences */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-muted">Dietary Preferences</label>
          <div className="flex flex-wrap gap-2">
            {DIETARY_OPTIONS.map((pref) => (
              <button key={pref} onClick={() => togglePref(pref)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${selectedPrefs.includes(pref) ? "bg-volt text-obsidian" : "border border-obsidian-border text-slate-muted hover:border-volt hover:text-volt"}`}>
                {pref}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleGenerate} disabled={loading}
          className="btn-volt py-3.5 px-8 font-black disabled:opacity-60 cta-press">
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating plan...</> : <><Zap className="h-4 w-4" /> Generate {planType === "week" ? "7-Day" : "Daily"} Meal Plan</>}
        </button>

        {error && <p className="text-sm text-coral-alert rounded-xl border border-coral-alert/30 bg-coral-alert/10 px-4 py-3">{error}</p>}
      </div>

      {/* Results */}
      {plan && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black tracking-tight">Your {planType === "week" ? "7-Day" : "Daily"} Plan</h2>
            <div className="flex items-center gap-2 text-xs font-bold">
              <Utensils className="h-3.5 w-3.5 text-volt" />
              <span className="text-slate-muted">Accuracy Score:</span>
              <span className={plan.accuracyScore >= 90 ? "text-volt" : plan.accuracyScore >= 70 ? "text-yellow-400" : "text-coral-alert"}>
                {plan.accuracyScore}%
              </span>
            </div>
          </div>
          {plan.days.map((day) => (
            <MealPlanCard key={day.dayNumber} day={day}
              calorieTarget={calorieTarget} proteinTarget={proteinTarget}
              dayLabel={planType === "week" ? DAY_NAMES[day.dayNumber - 1] : "Today's Plan"} />
          ))}
        </div>
      )}

      <style>{`.cta-press:active{transform:scale(0.97);filter:brightness(0.88)}`}</style>
    </div>
  );
}
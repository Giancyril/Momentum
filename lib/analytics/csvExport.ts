import { DEMO_ANALYTICS_DATA } from "./aggregator";

export function generateTelemetryCsv(): string {
  const rows: string[] = [];

  // Header 1: Volume Progression
  rows.push("--- WEEKLY VOLUME PROGRESSION ---");
  rows.push("Week,Total Reps,Total Volume (kg),Session Count,Average Form Score (%)");
  for (const v of DEMO_ANALYTICS_DATA.volumeProgression) {
    rows.push(`${v.weekLabel},${v.totalReps},${v.totalVolumeKg},${v.sessionCount},${v.avgFormScore}`);
  }

  rows.push("");
  // Header 2: Daily Energy Balance
  rows.push("--- DAILY ENERGY BALANCE ---");
  rows.push("Date,Consumed Calories (kcal),Target Calories (kcal),Balance (kcal)");
  for (const e of DEMO_ANALYTICS_DATA.energyBalanceHistory) {
    rows.push(`${e.date},${e.consumedKcal},${e.targetKcal},${e.balanceKcal}`);
  }

  rows.push("");
  // Header 3: Sleep & Biometric Correlation
  rows.push("--- SLEEP VS FORM ACCURACY CORRELATION ---");
  rows.push("Date,Workout Exercise,Sleep Duration (hours),Form Accuracy Score (%)");
  for (const s of DEMO_ANALYTICS_DATA.sleepPerformanceCorrelation) {
    rows.push(`${s.date},${s.workoutName},${s.sleepHours},${s.formAccuracyScore}`);
  }

  return rows.join("\n");
}
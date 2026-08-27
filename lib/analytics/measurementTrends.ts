import { BodyMeasurement, MeasurementTrend, UnitSystem } from "@/types/body";

export function kgToLbs(kg: number): number {
  return Number((kg * 2.20462).toFixed(1));
}

export function lbsToKg(lbs: number): number {
  return Number((lbs / 2.20462).toFixed(2));
}

export function cmToInches(cm: number): number {
  return Number((cm / 2.54).toFixed(1));
}

export function inchesToCm(inches: number): number {
  return Number((inches * 2.54).toFixed(1));
}

export interface MetricConfig {
  key: keyof BodyMeasurement;
  label: string;
  metricUnit: string;
  imperialUnit: string;
  converter: (val: number) => number;
}

export const TRACKED_METRICS: MetricConfig[] = [
  { key: "weightKg", label: "Body Weight", metricUnit: "kg", imperialUnit: "lbs", converter: kgToLbs },
  { key: "bodyFatPct", label: "Body Fat", metricUnit: "%", imperialUnit: "%", converter: (v) => v },
  { key: "waistCm", label: "Waist Circumference", metricUnit: "cm", imperialUnit: "in", converter: cmToInches },
  { key: "chestCm", label: "Chest Circumference", metricUnit: "cm", imperialUnit: "in", converter: cmToInches },
  { key: "hipsCm", label: "Hips Circumference", metricUnit: "cm", imperialUnit: "in", converter: cmToInches },
  { key: "leftArmCm", label: "Arm Size", metricUnit: "cm", imperialUnit: "in", converter: cmToInches },
  { key: "leftThighCm", label: "Thigh Size", metricUnit: "cm", imperialUnit: "in", converter: cmToInches },
];

export function calculateMeasurementTrends(
  logs: BodyMeasurement[],
  unitSystem: UnitSystem = "metric"
): MeasurementTrend[] {
  if (!logs || logs.length === 0) return [];

  // Sort chronologically ascending
  const sorted = [...logs].sort(
    (a, b) => new Date(a.measuredAt).getTime() - new Date(b.measuredAt).getTime()
  );

  const trends: MeasurementTrend[] = [];

  for (const config of TRACKED_METRICS) {
    const validEntries = sorted
      .filter((entry) => typeof entry[config.key] === "number" && !isNaN(entry[config.key] as number))
      .map((entry) => {
        const rawVal = entry[config.key] as number;
        const val = unitSystem === "imperial" ? config.converter(rawVal) : rawVal;
        return {
          date: entry.measuredAt,
          value: Number(val.toFixed(1)),
        };
      });

    if (validEntries.length === 0) continue;

    const starting = validEntries[0].value;
    const current = validEntries[validEntries.length - 1].value;
    const change = Number((current - starting).toFixed(1));
    const changePct = starting !== 0 ? Number(((change / starting) * 100).toFixed(1)) : 0;

    let trend: "down" | "up" | "neutral" = "neutral";
    if (change > 0.1) trend = "up";
    else if (change < -0.1) trend = "down";

    trends.push({
      metric: String(config.key),
      label: config.label,
      unit: unitSystem === "imperial" ? config.imperialUnit : config.metricUnit,
      currentValue: current,
      startingValue: starting,
      changeValue: change,
      changePct,
      trend,
      history: validEntries,
    });
  }

  return trends;
}
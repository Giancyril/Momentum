export interface BodyMeasurement {
  id?: string;
  userId?: string;
  measuredAt: string; // YYYY-MM-DD
  weightKg?: number | null;
  bodyFatPct?: number | null;
  chestCm?: number | null;
  waistCm?: number | null;
  hipsCm?: number | null;
  leftArmCm?: number | null;
  rightArmCm?: number | null;
  leftThighCm?: number | null;
  rightThighCm?: number | null;
  notes?: string | null;
}

export interface ProgressPhoto {
  id?: string;
  userId?: string;
  photoUrl: string;
  angle: "front" | "side" | "back";
  takenAt: string; // YYYY-MM-DD
  notes?: string | null;
}

export interface MeasurementTrend {
  metric: string;
  label: string;
  unit: string;
  currentValue: number;
  startingValue: number;
  changeValue: number;
  changePct: number;
  trend: "down" | "up" | "neutral";
  history: { date: string; value: number }[];
}

export type UnitSystem = "metric" | "imperial";
import { describe, it, expect } from "vitest";
import {
  kgToLbs,
  lbsToKg,
  cmToInches,
  inchesToCm,
  calculateMeasurementTrends,
} from "@/lib/analytics/measurementTrends";
import { BodyMeasurement } from "@/types/body";

describe("measurementTrends calculations", () => {
  it("converts kilograms to pounds accurately", () => {
    expect(kgToLbs(80.0)).toBe(176.4);
    expect(kgToLbs(100.0)).toBe(220.5);
  });

  it("converts pounds to kilograms accurately", () => {
    expect(lbsToKg(176.4)).toBe(80.01);
  });

  it("converts centimeters to inches accurately", () => {
    expect(cmToInches(100.0)).toBe(39.4);
    expect(cmToInches(2.54)).toBe(1.0);
  });

  it("converts inches to centimeters accurately", () => {
    expect(inchesToCm(10.0)).toBe(25.4);
  });

  const mockLogs: BodyMeasurement[] = [
    {
      measuredAt: "2026-08-01",
      weightKg: 85.0,
      bodyFatPct: 20.0,
      waistCm: 90.0,
      chestCm: 100.0,
    },
    {
      measuredAt: "2026-08-15",
      weightKg: 83.0,
      bodyFatPct: 19.0,
      waistCm: 88.0,
      chestCm: 101.0,
    },
    {
      measuredAt: "2026-08-27",
      weightKg: 81.0,
      bodyFatPct: 18.0,
      waistCm: 86.0,
      chestCm: 102.0,
    },
  ];

  it("calculates metric trends with correct deltas and direction", () => {
    const trends = calculateMeasurementTrends(mockLogs, "metric");
    expect(trends.length).toBeGreaterThan(0);

    const weightTrend = trends.find((t) => t.metric === "weightKg");
    expect(weightTrend).toBeDefined();
    expect(weightTrend?.startingValue).toBe(85.0);
    expect(weightTrend?.currentValue).toBe(81.0);
    expect(weightTrend?.changeValue).toBe(-4.0);
    expect(weightTrend?.trend).toBe("down");
    expect(weightTrend?.unit).toBe("kg");

    const chestTrend = trends.find((t) => t.metric === "chestCm");
    expect(chestTrend?.startingValue).toBe(100.0);
    expect(chestTrend?.currentValue).toBe(102.0);
    expect(chestTrend?.changeValue).toBe(2.0);
    expect(chestTrend?.trend).toBe("up");
  });

  it("calculates imperial trends with converted values", () => {
    const trends = calculateMeasurementTrends(mockLogs, "imperial");
    const weightTrend = trends.find((t) => t.metric === "weightKg");

    expect(weightTrend?.unit).toBe("lbs");
    expect(weightTrend?.startingValue).toBe(kgToLbs(85.0));
    expect(weightTrend?.currentValue).toBe(kgToLbs(81.0));
  });

  it("returns empty array when no measurements exist", () => {
    const trends = calculateMeasurementTrends([], "metric");
    expect(trends).toEqual([]);
  });
});
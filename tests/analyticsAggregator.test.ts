import { describe, it, expect } from "vitest";
import {
  computeTotalTonnage,
  computeEnergyBalance,
  calculateCorrelationScore,
  DEMO_ANALYTICS_DATA,
} from "@/lib/analytics/aggregator";
import { generateTelemetryCsv } from "@/lib/analytics/csvExport";

describe("analyticsAggregator calculations", () => {
  it("computes volume tonnage accurately (reps * weight)", () => {
    expect(computeTotalTonnage(10, 80)).toBe(800);
    expect(computeTotalTonnage(15, 60)).toBe(900);
    expect(computeTotalTonnage(20, 0)).toBe(20); // bodyweight fallback
  });

  it("computes caloric energy balance correctly (surplus vs deficit)", () => {
    expect(computeEnergyBalance(2150, 2200)).toBe(-50); // deficit
    expect(computeEnergyBalance(2400, 2200)).toBe(200); // surplus
    expect(computeEnergyBalance(2200, 2200)).toBe(0); // maintenance
  });

  it("evaluates sleep-form correlation score", () => {
    const scoreText = calculateCorrelationScore(
      DEMO_ANALYTICS_DATA.sleepPerformanceCorrelation
    );
    expect(scoreText).toContain("Strong positive");
    expect(scoreText).toContain("sleep");
  });

  it("generates CSV format with all 3 telemetry sections", () => {
    const csv = generateTelemetryCsv();
    expect(csv).toContain("--- WEEKLY VOLUME PROGRESSION ---");
    expect(csv).toContain("--- DAILY ENERGY BALANCE ---");
    expect(csv).toContain("--- SLEEP VS FORM ACCURACY CORRELATION ---");
    expect(csv).toContain("Week 1");
    expect(csv).toContain("Squats");
  });
});
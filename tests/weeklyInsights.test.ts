import { describe, it, expect } from "vitest";
import {
  createFallbackWeeklyInsights,
  WeeklyAggregatedMetrics,
} from "@/lib/ai/weeklyInsightsGenerator";

describe("Weekly Performance Insights Grounding", () => {
  it("generates markdown summary strictly citing exact logged numerical values", () => {
    const testMetrics: WeeklyAggregatedMetrics = {
      weekStartDate: "2026-08-21",
      workoutsCompleted: 4,
      workoutGoal: 5,
      avgCaloriesPerDay: 2410,
      avgProteinG: 162,
      avgSleepHours: 7.8,
      avgWaterMl: 2900,
      weightDeltaKg: -0.8,
    };

    const insights = createFallbackWeeklyInsights(testMetrics);

    // Assert exact presence of metrics in markdown
    expect(insights.summaryMarkdown).toContain("4 out of 5 planned workouts");
    expect(insights.summaryMarkdown).toContain("2410 kcal/day");
    expect(insights.summaryMarkdown).toContain("162g protein/day");
    expect(insights.summaryMarkdown).toContain("7.8 hours of sleep");
    expect(insights.summaryMarkdown).toContain("2900 ml of water");
    expect(insights.summaryMarkdown).toContain("-0.8 kg");

    // Highlight metrics consistency
    expect(insights.highlightMetrics.workoutsCompleted).toBe(4);
    expect(insights.highlightMetrics.avgProteinG).toBe(162);
  });
});
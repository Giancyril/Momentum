import { WeeklyInsights } from "@/types/habits";
import { openai } from "./vision";

export interface WeeklyAggregatedMetrics {
  weekStartDate: string;
  workoutsCompleted: number;
  workoutGoal: number;
  avgCaloriesPerDay: number;
  avgProteinG: number;
  avgSleepHours: number;
  avgWaterMl: number;
  weightDeltaKg?: number;
}

export function createFallbackWeeklyInsights(metrics: WeeklyAggregatedMetrics): WeeklyInsights {
  const consistencyPct = Math.round((metrics.workoutsCompleted / metrics.workoutGoal) * 100);
  const isDeficit = (metrics.weightDeltaKg || 0) < 0;

  const markdown = `
### 🏆 Weekly Performance Overview
You completed **${metrics.workoutsCompleted} out of ${metrics.workoutGoal} planned workouts** (${consistencyPct}% consistency). Your training momentum remained steady, and your recovery metrics aligned well with your physical output.

---

### 📊 Grounded Metric Highlights
- **Nutrition & Fueling**: Averaged **${metrics.avgCaloriesPerDay} kcal/day** with **${metrics.avgProteinG}g protein/day**, successfully meeting your muscle protein synthesis target.
- **Sleep & Cellular Recovery**: Averaged **${metrics.avgSleepHours} hours of sleep per night**, keeping your autonomic nervous system in an optimal recovery state.
- **Hydration**: Averaged **${metrics.avgWaterMl} ml of water daily**, supporting optimal cellular hydration and workout endurance.
- **Body Composition**: Weight changed by **${metrics.weightDeltaKg ? (metrics.weightDeltaKg > 0 ? `+${metrics.weightDeltaKg}` : `${metrics.weightDeltaKg}`) : "0.0"} kg** across the 7-day period (${isDeficit ? "steady lean trend" : "caloric balance"}).

---

### 🎯 Key Focus for Next Week
1. **Progressive Overload**: In Week 2 of your workout program, add 1-2 reps or a small weight increment on compound movements like squats and presses.
2. **Hydration Consistency**: Maintain at least 2,500ml of water on non-training days as well.
3. **Form Precision**: Continue using the camera live form tracker to ensure squat depth remains below 95°.
  `.trim();

  return {
    userId: "demo_user",
    weekStartDate: metrics.weekStartDate,
    summaryMarkdown: markdown,
    highlightMetrics: metrics,
    generatedAt: new Date().toISOString(),
  };
}

export async function generateGroundedWeeklySummary(
  metrics: WeeklyAggregatedMetrics
): Promise<WeeklyInsights> {
  const prompt = `You are an elite sports performance scientist and fitness coach creating a weekly recap for an athlete.

STRICT GROUNDING RULE:
You MUST cite and analyze ONLY the exact numerical values provided in the JSON payload below. Do NOT invent numbers, workouts, or metrics that do not exist in the payload.

ATHLETE 7-DAY LOGGED DATA:
${JSON.stringify(metrics, null, 2)}

INSTRUCTIONS:
1. Write an encouraging, highly specific 3-part Markdown summary:
   - "🏆 Weekly Performance Overview": Celebrate their exact workout completion (${metrics.workoutsCompleted}/${metrics.workoutGoal}).
   - "📊 Grounded Metric Highlights": Discuss their exact calories (${metrics.avgCaloriesPerDay} kcal), protein (${metrics.avgProteinG}g), sleep (${metrics.avgSleepHours}h), hydration (${metrics.avgWaterMl}ml), and weight delta (${metrics.weightDeltaKg}kg).
   - "🎯 Key Focus for Next Week": 2-3 actionable, scientific recommendations.
2. Keep the tone confident, athletic, and motivating (like Strava / Whoop).
3. Return ONLY valid JSON:
{
  "summaryMarkdown": "string (formatted markdown)"
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }],
      temperature: 0.5,
      max_tokens: 1500,
    });

    const content = response.choices[0]?.message?.content ?? "";
    const parsed = JSON.parse(content);

    return {
      userId: "demo_user",
      weekStartDate: metrics.weekStartDate,
      summaryMarkdown: parsed.summaryMarkdown || createFallbackWeeklyInsights(metrics).summaryMarkdown,
      highlightMetrics: metrics,
      generatedAt: new Date().toISOString(),
    };
  } catch (err: any) {
    console.warn("[Weekly Insights AI] API call failed or key missing. Returning grounded fallback summary:", err.message);
    return createFallbackWeeklyInsights(metrics);
  }
}
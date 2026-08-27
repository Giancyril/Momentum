import { describe, it, expect } from "vitest";
import { buildCoachSystemPrompt, DEFAULT_DEMO_CONTEXT } from "@/lib/ai/coachContext";
import { CoachAthleteContext } from "@/types/chat";

describe("coachContext prompt builder", () => {
  it("injects athlete name, calorie target, and protein targets into prompt", () => {
    const prompt = buildCoachSystemPrompt(DEFAULT_DEMO_CONTEXT);

    expect(prompt).toContain("Alex");
    expect(prompt).toContain("2200 kcal");
    expect(prompt).toContain("150g Protein");
    expect(prompt).toContain("5 days");
  });

  it("formats recent workouts list into system instructions", () => {
    const prompt = buildCoachSystemPrompt(DEFAULT_DEMO_CONTEXT);

    expect(prompt).toContain("Bodyweight Squat (15 reps, Form Accuracy: 96%)");
    expect(prompt).toContain("Push-Up (20 reps, Form Accuracy: 92%)");
  });

  it("handles empty workout history gracefully", () => {
    const emptyCtx: CoachAthleteContext = {
      ...DEFAULT_DEMO_CONTEXT,
      recentWorkouts: [],
    };
    const prompt = buildCoachSystemPrompt(emptyCtx);

    expect(prompt).toContain("No completed sessions logged yet this week");
  });

  it("includes CSCS coaching directives and medical safety constraints", () => {
    const prompt = buildCoachSystemPrompt(DEFAULT_DEMO_CONTEXT);

    expect(prompt).toContain("Never prescribe medical treatments");
    expect(prompt).toContain("extreme deficits (<1200 kcal)");
    expect(prompt).toContain("biomechanics (joint angles, torso posture, eccentric tempo)");
  });
});
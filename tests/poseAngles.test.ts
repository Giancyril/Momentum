import { describe, it, expect } from "vitest";
import { calculateAngle, extractJointAngles } from "@/lib/pose/angleCalculator";
import {
  createInitialDetectorState,
  processSquatFrame,
} from "@/lib/pose/exerciseDetectors/squatDetector";
import { processCurlFrame } from "@/lib/pose/exerciseDetectors/curlDetector";
import { processPushupFrame } from "@/lib/pose/exerciseDetectors/pushupDetector";
import { PoseLandmark, JointAngles } from "@/types/pose";

describe("Pose Estimation Trigonometry & Angle Math", () => {
  it("calculates accurate 90-degree right angle", () => {
    const hip: PoseLandmark = { x: 0, y: 1, z: 0, visibility: 1 };
    const knee: PoseLandmark = { x: 0, y: 0, z: 0, visibility: 1 }; // Vertex
    const ankle: PoseLandmark = { x: 1, y: 0, z: 0, visibility: 1 };

    const angle = calculateAngle(hip, knee, ankle);
    expect(angle).toBe(90);
  });

  it("calculates accurate 180-degree straight leg alignment", () => {
    const hip: PoseLandmark = { x: 0, y: 0, z: 0, visibility: 1 };
    const knee: PoseLandmark = { x: 0, y: 1, z: 0, visibility: 1 }; // Vertex
    const ankle: PoseLandmark = { x: 0, y: 2, z: 0, visibility: 1 };

    const angle = calculateAngle(hip, knee, ankle);
    expect(angle).toBe(180);
  });
});

describe("Exercise State Machine Rep Counting & Depth Flags", () => {
  it("counts valid squat rep when descending below 95 degrees and returning to standing", () => {
    let state = createInitialDetectorState();

    // 1. Standing tall
    let res = processSquatFrame({ leftKnee: 170, leftHip: 170 }, state);
    expect(res.state.phase).toBe("start");

    // 2. Descending
    res = processSquatFrame({ leftKnee: 130, leftHip: 120 }, res.state);
    expect(res.state.phase).toBe("eccentric");

    // 3. Max Parallel Depth (<95 deg)
    res = processSquatFrame({ leftKnee: 85, leftHip: 80 }, res.state);
    expect(res.state.phase).toBe("bottom");

    // 4. Driving Up
    res = processSquatFrame({ leftKnee: 120, leftHip: 110 }, res.state);
    expect(res.state.phase).toBe("concentric");

    // 5. Standing Lockout
    res = processSquatFrame({ leftKnee: 165, leftHip: 165 }, res.state);
    expect(res.state.repCount).toBe(1);
    expect(res.state.validReps).toBe(1);
    expect(res.feedback.score).toBeGreaterThanOrEqual(90);
  });

  it("flags shallow depth when user ascends early without reaching parallel", () => {
    let state = createInitialDetectorState();

    // Start -> Eccentric
    let res = processSquatFrame({ leftKnee: 130, leftHip: 120 }, state);
    // Ascend early without reaching <95 deg
    res = processSquatFrame({ leftKnee: 160, leftHip: 160 }, res.state);

    expect(res.feedback.flags).toContain("squat_depth_too_shallow");
  });

  it("counts bicep curl rep on peak contraction and extension", () => {
    let state = createInitialDetectorState();

    // Start extended
    let res = processCurlFrame({ leftElbow: 160 }, state);
    expect(res.state.phase).toBe("start");

    // Curling up
    res = processCurlFrame({ leftElbow: 110 }, res.state);
    expect(res.state.phase).toBe("concentric");

    // Peak squeeze (<55 deg)
    res = processCurlFrame({ leftElbow: 45 }, res.state);
    expect(res.state.phase).toBe("bottom");

    // Lowering back down
    res = processCurlFrame({ leftElbow: 90 }, res.state);
    expect(res.state.phase).toBe("eccentric");

    // Full extension lockout
    res = processCurlFrame({ leftElbow: 150 }, res.state);
    expect(res.state.repCount).toBe(1);
  });
});
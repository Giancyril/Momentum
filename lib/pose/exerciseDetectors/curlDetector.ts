import { JointAngles, FormFeedback } from "@/types/pose";
import { ExerciseDetectorState } from "./squatDetector";

export function processCurlFrame(
  angles: JointAngles,
  state: ExerciseDetectorState
): { state: ExerciseDetectorState; feedback: FormFeedback } {
  const elbowAngle = Math.min(angles.leftElbow || 160, angles.rightElbow || 160);
  let { repCount, validReps, phase, maxElbowAngleInRep, historyScores } = state;
  let message = "Extend arms fully to start curl.";
  let score = 100;

  switch (phase) {
    case "start":
      if (elbowAngle > 140) {
        message = "Arms extended. Curl weight up toward shoulders.";
      } else if (elbowAngle < 130) {
        phase = "concentric";
        message = "Curling up... Keep elbows pinned to sides.";
      }
      break;

    case "concentric":
      if (elbowAngle <= 55) {
        phase = "bottom"; // peak contraction
        message = "Peak contraction! Squeeze biceps, then lower with control.";
      }
      break;

    case "bottom":
      if (elbowAngle > 70) {
        phase = "eccentric";
        message = "Lowering under control (3-second negative).";
      }
      break;

    case "eccentric":
      if (elbowAngle >= 145) {
        repCount += 1;
        validReps += 1;
        score = 95;
        message = `Rep ${repCount} complete! Clean full range of motion.`;
        historyScores.push(score);
        phase = "start";
      }
      break;
  }

  return {
    state: {
      ...state,
      repCount,
      validReps,
      phase,
      historyScores,
    },
    feedback: {
      flags: [],
      score,
      message,
    },
  };
}
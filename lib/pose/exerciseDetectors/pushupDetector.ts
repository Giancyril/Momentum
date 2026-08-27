import { JointAngles, FormFeedback } from "@/types/pose";
import { ExerciseDetectorState } from "./squatDetector";

export function processPushupFrame(
  angles: JointAngles,
  state: ExerciseDetectorState
): { state: ExerciseDetectorState; feedback: FormFeedback } {
  const elbowAngle = Math.min(angles.leftElbow || 160, angles.rightElbow || 160);
  let { repCount, validReps, phase, historyScores } = state;
  let message = "Hold high plank position to begin.";
  let score = 100;

  switch (phase) {
    case "start":
      if (elbowAngle >= 145) {
        message = "High plank locked. Lower chest toward floor.";
      } else if (elbowAngle < 135) {
        phase = "eccentric";
        message = "Lowering chest... Keep elbows tucked at 45°.";
      }
      break;

    case "eccentric":
      if (elbowAngle <= 90) {
        phase = "bottom";
        message = "Chest at depth! Press the floor away.";
      }
      break;

    case "bottom":
      if (elbowAngle > 105) {
        phase = "concentric";
        message = "Pressing up! Maintain rigid core line.";
      }
      break;

    case "concentric":
      if (elbowAngle >= 145) {
        repCount += 1;
        validReps += 1;
        score = 95;
        message = `Rep ${repCount} complete! Strong lockout.`;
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
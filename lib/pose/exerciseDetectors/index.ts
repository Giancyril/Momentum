import { JointAngles, FormFeedback } from "@/types/pose";
import {
  ExerciseDetectorState,
  createInitialDetectorState,
  processSquatFrame,
} from "./squatDetector";
import { processCurlFrame } from "./curlDetector";
import { processPushupFrame } from "./pushupDetector";

export { createInitialDetectorState, type ExerciseDetectorState };

export function processExerciseFrame(
  exerciseName: string,
  angles: JointAngles,
  state: ExerciseDetectorState
): { state: ExerciseDetectorState; feedback: FormFeedback } {
  const norm = exerciseName.toLowerCase();

  if (norm.includes("squat") || norm.includes("lunge")) {
    return processSquatFrame(angles, state);
  }

  if (norm.includes("curl")) {
    return processCurlFrame(angles, state);
  }

  if (norm.includes("pushup") || norm.includes("push-up") || norm.includes("press")) {
    return processPushupFrame(angles, state);
  }

  // Default to squat processor for general compound tracking
  return processSquatFrame(angles, state);
}
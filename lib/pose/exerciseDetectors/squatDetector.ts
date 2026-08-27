import { JointAngles, RepPhase, FormFlag, FormFeedback } from "@/types/pose";

export interface ExerciseDetectorState {
  repCount: number;
  validReps: number;
  phase: RepPhase;
  minKneeAngleInRep: number;
  maxElbowAngleInRep: number;
  activeFlags: FormFlag[];
  historyScores: number[];
}

export function createInitialDetectorState(): ExerciseDetectorState {
  return {
    repCount: 0,
    validReps: 0,
    phase: "start",
    minKneeAngleInRep: 180,
    maxElbowAngleInRep: 0,
    activeFlags: [],
    historyScores: [],
  };
}

export function processSquatFrame(
  angles: JointAngles,
  state: ExerciseDetectorState
): { state: ExerciseDetectorState; feedback: FormFeedback } {
  const kneeAngle = Math.min(angles.leftKnee || 170, angles.rightKnee || 170);
  const hipAngle = Math.min(angles.leftHip || 170, angles.rightHip || 170);

  let { repCount, validReps, phase, minKneeAngleInRep, activeFlags, historyScores } = state;
  const currentFlags: FormFlag[] = [];
  let message = "Stand tall to begin squat.";
  let score = 100;

  // Track minimum knee angle during this rep
  if (kneeAngle < minKneeAngleInRep) {
    minKneeAngleInRep = kneeAngle;
  }

  // Check form flaws
  if (hipAngle < 45) {
    currentFlags.push("back_not_straight");
  }

  // Squat State Machine
  switch (phase) {
    case "start":
      if (kneeAngle > 150) {
        message = "Ready. Initiate descent by hinging hips and knees.";
      } else if (kneeAngle <= 140) {
        phase = "eccentric";
        minKneeAngleInRep = kneeAngle;
        message = "Lowering... Keep chest up and knees tracking out.";
      }
      break;

    case "eccentric":
      if (kneeAngle <= 95) {
        phase = "bottom";
        message = "Great depth! Drive up through your heels.";
      } else if (kneeAngle > 155) {
        // Ascended too early without reaching depth
        currentFlags.push("squat_depth_too_shallow");
        phase = "start";
        message = "Shallow depth — break parallel (below 90°) next time.";
      } else {
        message = "Descending... Target 90° knee angle.";
      }
      break;

    case "bottom":
      if (kneeAngle > 105) {
        phase = "concentric";
        message = "Driving up! Squeeze glutes at top.";
      }
      break;

    case "concentric":
      if (kneeAngle >= 155) {
        // Rep completed!
        repCount += 1;
        const reachedParallel = minKneeAngleInRep <= 100;

        if (reachedParallel && !currentFlags.includes("back_not_straight")) {
          validReps += 1;
          score = 95;
          message = `Rep ${repCount} complete! Perfect depth (${minKneeAngleInRep}°).`;
        } else {
          score = 70;
          currentFlags.push("squat_depth_too_shallow");
          message = `Rep ${repCount} logged (shallow: ${minKneeAngleInRep}°).`;
        }

        historyScores.push(score);
        phase = "start";
        minKneeAngleInRep = 180;
      } else {
        message = "Ascending... Lock out at the top.";
      }
      break;
  }

  // Calculate current score
  if (currentFlags.length > 0) {
    score = Math.max(50, 100 - currentFlags.length * 20);
  }

  return {
    state: {
      repCount,
      validReps,
      phase,
      minKneeAngleInRep,
      maxElbowAngleInRep: state.maxElbowAngleInRep,
      activeFlags: currentFlags,
      historyScores,
    },
    feedback: {
      flags: currentFlags,
      score,
      message,
    },
  };
}
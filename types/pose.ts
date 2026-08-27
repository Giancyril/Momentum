// ── Pose Estimation & Form Analysis Types ─────────────────────────

export interface PoseLandmark {
  x: number;
  y: number;
  z: number;
  visibility: number;
}

export interface JointAngles {
  leftKnee?: number;
  rightKnee?: number;
  leftHip?: number;
  rightHip?: number;
  leftElbow?: number;
  rightElbow?: number;
  leftShoulder?: number;
  rightShoulder?: number;
  spineAngle?: number;
}

export type RepPhase = "start" | "eccentric" | "bottom" | "concentric" | "complete";

export interface RepState {
  count: number;
  phase: RepPhase;
  isValid: boolean;       // false = rep detected but form flagged
}

export type FormFlag =
  | "squat_depth_too_shallow"
  | "knee_valgus"           // knees caving in
  | "back_not_straight"
  | "elbows_flaring"
  | "hip_shift"
  | "head_forward";

export interface FormFeedback {
  flags: FormFlag[];
  score: number;            // 0-100
  message: string;          // Human-readable tip
}

export interface PoseSession {
  exerciseName: string;
  totalReps: number;
  validReps: number;
  formFeedback: FormFeedback;
  durationSeconds: number;
}
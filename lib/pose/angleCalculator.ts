import { PoseLandmark, JointAngles } from "@/types/pose";

/**
 * Calculates the internal angle between three 2D/3D points where B is the vertex.
 * Returns angle in degrees (0° - 180°).
 */
export function calculateAngle(
  pointA: PoseLandmark,
  pointB: PoseLandmark,
  pointC: PoseLandmark
): number {
  if (!pointA || !pointB || !pointC) return 0;

  // Vector BA and Vector BC
  const radians =
    Math.atan2(pointC.y - pointB.y, pointC.x - pointB.x) -
    Math.atan2(pointA.y - pointB.y, pointA.x - pointB.x);

  let angle = Math.abs((radians * 180.0) / Math.PI);

  if (angle > 180.0) {
    angle = 360.0 - angle;
  }

  return Math.round(angle);
}

/**
 * Standard MediaPipe Pose Landmark Indices:
 * 11: left_shoulder,  12: right_shoulder
 * 13: left_elbow,     14: right_elbow
 * 15: left_wrist,     16: right_wrist
 * 23: left_hip,       24: right_hip
 * 25: left_knee,      26: right_knee
 * 27: left_ankle,     28: right_ankle
 */
export function extractJointAngles(landmarks: PoseLandmark[]): JointAngles {
  if (!landmarks || landmarks.length < 33) {
    return {};
  }

  const leftShoulder = landmarks[11];
  const rightShoulder = landmarks[12];
  const leftElbow = landmarks[13];
  const rightElbow = landmarks[14];
  const leftWrist = landmarks[15];
  const rightWrist = landmarks[16];
  const leftHip = landmarks[23];
  const rightHip = landmarks[24];
  const leftKnee = landmarks[25];
  const rightKnee = landmarks[26];
  const leftAnkle = landmarks[27];
  const rightAnkle = landmarks[28];

  return {
    leftKnee: calculateAngle(leftHip, leftKnee, leftAnkle),
    rightKnee: calculateAngle(rightHip, rightKnee, rightAnkle),
    leftHip: calculateAngle(leftShoulder, leftHip, leftKnee),
    rightHip: calculateAngle(rightShoulder, rightHip, rightKnee),
    leftElbow: calculateAngle(leftShoulder, leftElbow, leftWrist),
    rightElbow: calculateAngle(rightShoulder, rightElbow, rightWrist),
    leftShoulder: calculateAngle(leftElbow, leftShoulder, leftHip),
    rightShoulder: calculateAngle(rightElbow, rightShoulder, rightHip),
  };
}
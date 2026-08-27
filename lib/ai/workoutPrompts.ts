import { FitnessGoal, ExperienceLevel, EquipmentType, WorkoutPlan } from "@/types/workout";
import { openai } from "./vision";

export interface WorkoutGenerationParams {
  goal: FitnessGoal;
  experienceLevel: ExperienceLevel;
  equipment: EquipmentType;
  daysPerWeek: number;
  limitations?: string;
}

const POSE_SUPPORTED_EXERCISES = [
  "squat", "bodyweight squat", "goblet squat", "barbell squat",
  "pushup", "push-up", "incline pushup",
  "bicep curl", "dumbbell bicep curl", "hammer curl",
  "lunge", "walking lunge", "reverse lunge",
  "shoulder press", "overhead press", "dumbbell overhead press",
  "glute bridge", "plank", "jumping jacks"
];

function isPoseSupported(exerciseName: string): boolean {
  const norm = exerciseName.toLowerCase();
  return POSE_SUPPORTED_EXERCISES.some((p) => norm.includes(p));
}

export function generateFallbackWorkoutPlan(params: WorkoutGenerationParams): WorkoutPlan {
  const goalTitles: Record<FitnessGoal, string> = {
    hypertrophy: "Muscle Hypertrophy & Strength Program",
    fat_loss: "Metabolic Conditioning & Lean Body Program",
    endurance: "Cardiovascular Endurance & Functional Split",
    general_health: "Total Body Mobility & Functional Fitness",
  };

  const isDumbbell = params.equipment === "dumbbells_only";
  const isBodyweight = params.equipment === "bodyweight_only";

  return {
    title: `${params.daysPerWeek}-Day ${goalTitles[params.goal]}`,
    goal: params.goal,
    experienceLevel: params.experienceLevel,
    durationWeeks: 4,
    safetyNote:
      "Always perform a 5-10 minute dynamic warm-up before lifting. Rest adequately between sets. If you experience sharp joint pain or dizziness, stop immediately.",
    schedule: [
      {
        week: 1,
        theme: "Week 1: Neuromuscular Adaptation & Technique Foundation",
        days: [
          {
            day: 1,
            focus: "Upper Body Strength & Postural Stability",
            estimatedDurationMin: 45,
            exercises: [
              {
                name: isBodyweight ? "Standard Push-Up" : "Dumbbell Bench Press",
                sets: 3,
                reps: "8-12",
                restSeconds: 90,
                poseTrackingSupported: true,
                muscleGroups: ["Chest", "Front Delts", "Triceps"],
                cues: "Keep core tight, elbows tucked at 45 degrees, and control the lowering phase.",
              },
              {
                name: isBodyweight ? "Inverted Row / Door Pull" : "Dumbbell Bent-Over Row",
                sets: 3,
                reps: "10-12",
                restSeconds: 90,
                poseTrackingSupported: false,
                muscleGroups: ["Lats", "Rhomboids", "Biceps"],
                cues: "Retract shoulder blades first, pull elbows toward hips without rounding back.",
              },
              {
                name: "Standing Dumbbell Bicep Curl",
                sets: 3,
                reps: "12-15",
                restSeconds: 60,
                poseTrackingSupported: true,
                muscleGroups: ["Biceps", "Forearms"],
                cues: "Pin elbows to ribcage, squeeze at the peak without swinging hips.",
              },
            ],
          },
          {
            day: 2,
            focus: "Lower Body Power & Knee Tracking",
            estimatedDurationMin: 50,
            exercises: [
              {
                name: isBodyweight ? "Bodyweight Air Squat" : "Goblet Squat",
                sets: 4,
                reps: "10-12",
                restSeconds: 90,
                poseTrackingSupported: true,
                muscleGroups: ["Quadriceps", "Glutes", "Core"],
                cues: "Drive knees out in line with toes, maintain neutral spine, and break parallel depth.",
              },
              {
                name: "Walking Lunges",
                sets: 3,
                reps: "10 each leg",
                restSeconds: 75,
                poseTrackingSupported: true,
                muscleGroups: ["Glutes", "Hamstrings", "Quads"],
                cues: "Step forward with upright torso, lowering rear knee gently toward the floor.",
              },
              {
                name: "Glute Bridge & Core Hold",
                sets: 3,
                reps: "15 reps",
                restSeconds: 60,
                poseTrackingSupported: true,
                muscleGroups: ["Glutes", "Hamstrings", "Lower Back"],
                cues: "Drive through heels, squeeze glutes at top for 2 seconds without hyper-extending.",
              },
            ],
          },
        ],
      },
      {
        week: 2,
        theme: "Week 2: Progressive Volume & Load Escalation",
        days: [
          {
            day: 1,
            focus: "Upper Body Hypertrophy & Tempo Control",
            estimatedDurationMin: 45,
            exercises: [
              {
                name: isBodyweight ? "Decline Push-Up" : "Incline Dumbbell Press",
                sets: 4,
                reps: "10-12",
                restSeconds: 90,
                poseTrackingSupported: true,
                muscleGroups: ["Upper Chest", "Shoulders"],
                cues: "Lower the weight with a controlled 3-second eccentric count.",
              },
              {
                name: "Overhead Dumbbell Shoulder Press",
                sets: 3,
                reps: "8-10",
                restSeconds: 90,
                poseTrackingSupported: true,
                muscleGroups: ["Shoulders", "Triceps"],
                cues: "Press directly overhead without arching your lower back.",
              },
            ],
          },
          {
            day: 2,
            focus: "Lower Body Stability & Hip Hinge Mechanics",
            estimatedDurationMin: 50,
            exercises: [
              {
                name: isBodyweight ? "Tempo Bodyweight Squat (3-0-1)" : "Dumbbell Romanian Deadlift",
                sets: 4,
                reps: "10-12",
                restSeconds: 90,
                poseTrackingSupported: true,
                muscleGroups: ["Hamstrings", "Glutes", "Lower Back"],
                cues: "Hinge at hips, keep weights close to shins, and maintain flat spine.",
              },
            ],
          },
        ],
      },
    ],
  };
}

export async function generateAIPersonalizedWorkout(
  params: WorkoutGenerationParams
): Promise<WorkoutPlan> {
  const prompt = `You are a certified CSCS Strength and Conditioning Specialist creating a scientifically structured, safe, personalized multi-week workout program.

ATHLETE PROFILE:
- Primary Goal: ${params.goal}
- Experience Level: ${params.experienceLevel}
- Available Equipment: ${params.equipment}
- Days per Week: ${params.daysPerWeek}
- Stated Limitations / Injuries: ${params.limitations || "None reported"}

CRITICAL SAFETY & RESPONSIBLE DESIGN GUARDRAILS:
1. NEVER prescribe dangerous exercises that aggravate stated injuries or limitations (e.g. if back issues stated, avoid heavy spinal compression).
2. For "beginner" level, keep total weekly volume moderate (10-14 working sets per muscle group max) to prevent rhabdomyolysis or severe DOMS.
3. Every exercise MUST include concise, high-impact form coaching cues focusing on joint alignment and tempo.
4. Structure a 4-week progression: Week 1 (Foundation/Form), Week 2 (Volume Increase), Week 3 (Intensity/Overload), Week 4 (Deload/Active Recovery).
5. Output ONLY valid JSON matching this schema:
{
  "title": "string",
  "goal": "${params.goal}",
  "experienceLevel": "${params.experienceLevel}",
  "durationWeeks": 4,
  "safetyNote": "string",
  "schedule": [
    {
      "week": 1,
      "theme": "string",
      "days": [
        {
          "day": 1,
          "focus": "string",
          "estimatedDurationMin": 45,
          "exercises": [
            {
              "name": "string",
              "sets": 3,
              "reps": "8-12",
              "restSeconds": 90,
              "poseTrackingSupported": true,
              "muscleGroups": ["string"],
              "cues": "string"
            }
          ]
        }
      ]
    }
  ]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const content = response.choices[0]?.message?.content ?? "";
    const parsed = JSON.parse(content) as WorkoutPlan;

    // Post-process to ensure pose tracking flags are accurate
    parsed.schedule.forEach((week) => {
      week.days.forEach((day) => {
        day.exercises.forEach((ex) => {
          ex.poseTrackingSupported = isPoseSupported(ex.name);
        });
      });
    });

    return parsed;
  } catch (err: any) {
    console.warn("[Workout AI] API call failed or key missing. Returning structured fallback plan:", err.message);
    return generateFallbackWorkoutPlan(params);
  }
}
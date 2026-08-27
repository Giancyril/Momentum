export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  category: "streak" | "volume" | "form" | "nutrition" | "consistency";
  xpAward: number;
  iconName: string;
  tier: "bronze" | "silver" | "gold" | "diamond";
}

export interface UserAchievement {
  id?: string;
  userId?: string;
  badgeId: string;
  badgeName: string;
  badgeDescription: string;
  xpAwarded: number;
  unlockedAt: string;
  isNew?: boolean;
}

export interface UserXPStatus {
  totalXp: number;
  level: number;
  levelTitle: string;
  currentLevelBaseXp: number;
  nextLevelXp: number;
  progressPct: number;
  unlockedBadges: UserAchievement[];
  availableBadges: BadgeDefinition[];
}

export const BADGE_REGISTRY: BadgeDefinition[] = [
  {
    id: "first_workout",
    name: "First Blood",
    description: "Complete your first live or logged workout session.",
    category: "volume",
    xpAward: 100,
    iconName: "Dumbbell",
    tier: "bronze",
  },
  {
    id: "streak_3_days",
    name: "Ignition",
    description: "Maintain a 3-day workout or habit logging streak.",
    category: "streak",
    xpAward: 250,
    iconName: "Flame",
    tier: "bronze",
  },
  {
    id: "streak_7_days",
    name: "Momentum",
    description: "Hit a full 7-day uninterrupted streak.",
    category: "streak",
    xpAward: 500,
    iconName: "Zap",
    tier: "silver",
  },
  {
    id: "perfect_form_squat",
    name: "Depth Master",
    description: "Execute a live squat set with >95% form accuracy score.",
    category: "form",
    xpAward: 300,
    iconName: "ShieldCheck",
    tier: "silver",
  },
  {
    id: "reps_100_club",
    name: "Century Club",
    description: "Complete 100 total reps with live computer vision tracking.",
    category: "volume",
    xpAward: 600,
    iconName: "Trophy",
    tier: "gold",
  },
  {
    id: "meal_scan_5",
    name: "Nutrition Grounding",
    description: "Analyze 5 meals with USDA verified macro identification.",
    category: "nutrition",
    xpAward: 350,
    iconName: "Utensils",
    tier: "bronze",
  },
  {
    id: "streak_30_days",
    name: "Titan of Discipline",
    description: "Complete a 30-day streak across workouts, nutrition, and habits.",
    category: "consistency",
    xpAward: 2000,
    iconName: "Crown",
    tier: "diamond",
  },
];
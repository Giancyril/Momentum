"use client";

import React from "react";
import { BadgeDefinition } from "@/types/gamification";
import {
  Trophy,
  Flame,
  Zap,
  ShieldCheck,
  Dumbbell,
  Utensils,
  Crown,
  Lock,
} from "lucide-react";

interface Props {
  badge: BadgeDefinition;
  isUnlocked: boolean;
  unlockedAt?: string;
}

const ICONS: Record<string, React.ElementType> = {
  Dumbbell,
  Flame,
  Zap,
  ShieldCheck,
  Trophy,
  Utensils,
  Crown,
};

const TIER_STYLES: Record<string, { border: string; glow: string; text: string; bg: string }> = {
  bronze: {
    border: "border-amber-700/50",
    glow: "shadow-amber-900/20",
    text: "text-amber-500",
    bg: "bg-amber-900/10",
  },
  silver: {
    border: "border-slate-400/50",
    glow: "shadow-slate-500/20",
    text: "text-slate-300",
    bg: "bg-slate-700/10",
  },
  gold: {
    border: "border-yellow-400/60",
    glow: "shadow-yellow-500/20",
    text: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  diamond: {
    border: "border-cyan-400/80",
    glow: "shadow-cyan-500/30",
    text: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
};

export function AchievementBadge({ badge, isUnlocked, unlockedAt }: Props) {
  const IconComponent = ICONS[badge.iconName] || Trophy;
  const tierStyle = TIER_STYLES[badge.tier] || TIER_STYLES.bronze;

  return (
    <div
      className={`rounded-2xl border p-5 transition-all relative overflow-hidden flex flex-col justify-between ${
        isUnlocked
          ? `bg-obsidian-card ${tierStyle.border} shadow-lg ${tierStyle.glow} hover:border-volt/60`
          : "bg-obsidian/60 border-obsidian-border opacity-50 grayscale"
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div
            className={`h-11 w-11 rounded-2xl flex items-center justify-center border ${
              isUnlocked
                ? `${tierStyle.bg} ${tierStyle.border} ${tierStyle.text}`
                : "bg-obsidian border-obsidian-border text-slate-muted"
            }`}
          >
            {isUnlocked ? (
              <IconComponent className="h-5 w-5" />
            ) : (
              <Lock className="h-4 w-4 text-slate-muted" />
            )}
          </div>
          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${tierStyle.border} ${tierStyle.text}`}>
            {badge.tier}
          </span>
        </div>

        <h4 className="text-sm font-black text-white">{badge.name}</h4>
        <p className="text-xs text-slate-muted leading-relaxed mt-1">{badge.description}</p>
      </div>

      <div className="flex items-center justify-between pt-4 mt-4 border-t border-obsidian-border text-xs">
        <span className="font-bold text-volt">+{badge.xpAward} XP</span>
        {isUnlocked && unlockedAt ? (
          <span className="text-[10px] text-slate-muted font-semibold">Unlocked</span>
        ) : (
          <span className="text-[10px] text-slate-muted font-semibold">Locked</span>
        )}
      </div>
    </div>
  );
}
"use client";

import React from "react";
import { UserXPStatus } from "@/types/gamification";
import { Zap, Crown, Award } from "lucide-react";

interface Props {
  status: UserXPStatus;
}

export function XPProgressBar({ status }: Props) {
  const xpNeeded = status.nextLevelXp - status.totalXp;

  return (
    <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-volt volt-glow text-obsidian font-black text-xl">
            {status.level}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black text-white">{status.levelTitle}</h3>
              <span className="metric-chip">Rank Tier {status.level}</span>
            </div>
            <p className="text-xs text-slate-muted">
              {status.totalXp.toLocaleString()} Total XP earned • {xpNeeded > 0 ? `${xpNeeded.toLocaleString()} XP to Level ${status.level + 1}` : "Max Tier Reached"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-volt">
          <Award className="h-4 w-4" />
          <span>{status.unlockedBadges.length} / {status.availableBadges.length} Badges Unlocked</span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="space-y-1.5 pt-1">
        <div className="h-3 w-full rounded-full bg-obsidian border border-obsidian-border overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-volt-dim to-volt transition-all duration-500 shadow-sm shadow-volt/40"
            style={{ width: `${status.progressPct}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[10px] font-bold text-slate-muted">
          <span>Level {status.level} ({status.currentLevelBaseXp} XP)</span>
          <span className="text-volt font-black">{status.progressPct}%</span>
          <span>Level {status.level + 1} ({status.nextLevelXp} XP)</span>
        </div>
      </div>
    </div>
  );
}
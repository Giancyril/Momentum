"use client";

import React, { useState, useEffect } from "react";
import { UserXPStatus, BADGE_REGISTRY } from "@/types/gamification";
import { XPProgressBar } from "@/components/gamification/XPProgressBar";
import { AchievementBadge } from "@/components/gamification/AchievementBadge";
import { Trophy, Sparkles, Filter, ShieldCheck, Flame, Dumbbell } from "lucide-react";

export default function AchievementsPage() {
  const [status, setStatus] = useState<UserXPStatus | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAchievements() {
      try {
        const res = await fetch("/api/achievements/check");
        const data: UserXPStatus = await res.json();
        setStatus(data);
      } catch (err) {
        console.error("Failed to load achievements:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAchievements();
  }, []);

  if (loading || !status) {
    return (
      <div className="p-12 text-center text-slate-muted text-xs animate-fade-in">
        Loading athlete progression telemetry...
      </div>
    );
  }

  const unlockedIds = new Set(status.unlockedBadges.map((b) => b.badgeId));

  const filteredBadges = status.availableBadges.filter((b) => {
    if (selectedCategory === "all") return true;
    return b.category === selectedCategory;
  });

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="metric-chip">Athlete Rank & Milestones</span>
            <span className="text-xs text-slate-muted">• Real-Time XP Gamification</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Achievements & XP</h1>
        </div>

        {/* Total Score Ribbon */}
        <div className="flex items-center gap-2 bg-volt/10 border border-volt/20 px-4 py-2 rounded-2xl">
          <Trophy className="h-4 w-4 text-volt" />
          <span className="text-xs font-black text-volt">{status.totalXp.toLocaleString()} Total XP</span>
        </div>
      </div>

      {/* Level & XP Progress Meter */}
      <XPProgressBar status={status} />

      {/* Badges Showcase with Category Filter */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-white">Badge Showcase</h3>
            <span className="text-xs text-slate-muted">({status.unlockedBadges.length} earned)</span>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All" },
              { id: "streak", label: "Streaks" },
              { id: "volume", label: "Volume" },
              { id: "form", label: "Form" },
              { id: "nutrition", label: "Nutrition" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-volt text-obsidian shadow-sm shadow-volt/20"
                    : "border border-obsidian-border bg-obsidian text-slate-muted hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBadges.map((badge) => {
            const isUnlocked = unlockedIds.has(badge.id);
            const userBadge = status.unlockedBadges.find((b) => b.badgeId === badge.id);
            return (
              <AchievementBadge
                key={badge.id}
                badge={badge}
                isUnlocked={isUnlocked}
                unlockedAt={userBadge?.unlockedAt}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
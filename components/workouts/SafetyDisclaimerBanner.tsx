"use client";

import React from "react";
import { Shield, AlertCircle } from "lucide-react";

interface SafetyDisclaimerBannerProps {
  customNote?: string;
}

export function SafetyDisclaimerBanner({ customNote }: SafetyDisclaimerBannerProps) {
  return (
    <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-4.5 flex items-start gap-3.5 text-xs text-slate-muted leading-relaxed">
      <Shield className="h-5 w-5 shrink-0 text-volt mt-0.5" />
      <div className="space-y-1">
        <p className="font-bold text-white">Health & Medical Safety Disclaimer</p>
        <p>
          MomentumAI generates recommendations based on general sports science and exercise programming principles. It is NOT a medical diagnosis, physical therapy prescription, or personalized physician advice.
        </p>
        {customNote && (
          <p className="text-volt font-medium pt-1">
            Program Guidance: {customNote}
          </p>
        )}
      </div>
    </div>
  );
}
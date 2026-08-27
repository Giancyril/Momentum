"use client";

import React, { useState } from "react";
import { Send, Sparkles, Loader2 } from "lucide-react";

interface Props {
  onSendMessage: (text: string) => void;
  disabled: boolean;
}

const QUICK_PROMPTS = [
  "How should I hit my protein goal today?",
  "Review my squat form cues",
  "Should I train or rest with 7.5 hrs sleep?",
  "Recommend a post-workout meal",
];

export function ChatInput({ onSendMessage, disabled }: Props) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || disabled) return;
    onSendMessage(input.trim());
    setInput("");
  };

  return (
    <div className="space-y-3">
      {/* Quick Prompts */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-[10px] font-bold text-slate-muted shrink-0 mr-1 flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-volt" /> Quick Ask:
        </span>
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={disabled}
            onClick={() => onSendMessage(prompt)}
            className="shrink-0 rounded-full border border-obsidian-border bg-obsidian px-3 py-1 text-[11px] font-semibold text-slate-muted hover:border-volt hover:text-volt transition disabled:opacity-50 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Momentum Coach anything about training, form, or nutrition..."
          disabled={disabled}
          className="w-full rounded-2xl border border-obsidian-border bg-obsidian-card px-4 py-3.5 pr-14 text-xs font-medium text-white placeholder-slate-muted outline-none focus:border-volt transition"
        />
        <button
          type="submit"
          disabled={!input.trim() || disabled}
          className="absolute right-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-volt text-obsidian font-bold transition hover:bg-volt-dim disabled:opacity-40 disabled:hover:bg-volt cursor-pointer"
        >
          {disabled ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </form>
    </div>
  );
}
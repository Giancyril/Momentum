"use client";

import React from "react";
import { ChatMessage } from "@/types/chat";
import { Zap, User } from "lucide-react";

interface Props {
  message: ChatMessage;
}

export function ChatBubble({ message }: Props) {
  const isCoach = message.role === "assistant";

  return (
    <div
      className={`flex items-start gap-3 animate-fade-in ${
        isCoach ? "justify-start" : "justify-end"
      }`}
    >
      {isCoach && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-volt volt-glow text-obsidian font-black">
          <Zap className="h-4 w-4" strokeWidth={2.5} />
        </div>
      )}

      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs leading-relaxed ${
          isCoach
            ? "bg-obsidian-card border border-obsidian-border text-slate-100 shadow-md whitespace-pre-wrap"
            : "bg-volt text-obsidian font-semibold"
        }`}
      >
        {message.content}
      </div>

      {!isCoach && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-obsidian-hover border border-obsidian-border text-slate-muted">
          <User className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}
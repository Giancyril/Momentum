"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "@/types/chat";
import { ChatBubble } from "./ChatBubble";
import { ChatInput } from "./ChatInput";
import { Zap, Bot, ShieldCheck } from "lucide-react";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-msg",
    role: "assistant",
    content: "Welcome to your coaching corner! I'm synced with your 7-day workouts, 2,200 kcal nutrition plan, and recovery metrics. What are we optimizing today?",
    createdAt: new Date().toISOString(),
  },
];

export function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setIsStreaming(true);

    const assistantMsgId = "assistant-" + Date.now();
    const placeholderMsg: ChatMessage = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
    };

    setMessages([...nextMessages, placeholderMsg]);

    try {
      const res = await fetch("/api/coach/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok) throw new Error("Failed to stream coach response");
      if (!res.body) throw new Error("ReadableStream not supported");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId ? { ...msg, content: accumulated } : msg
          )
        );
      }
    } catch (err: any) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                content:
                  "I experienced an issue fetching that advice. Check your internet connection or try asking again.",
              }
            : msg
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="flex flex-col h-[650px] rounded-2xl border border-obsidian-border bg-obsidian-card overflow-hidden">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-obsidian-border flex items-center justify-between bg-obsidian/40">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-volt volt-glow text-obsidian font-black">
            <Zap className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-white">Momentum AI Coach</h3>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-400">Live Telemetry Sync</span>
            </div>
            <p className="text-[11px] text-slate-muted">CSCS-Grounded Strength & Nutrition Intelligence</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-muted bg-obsidian px-3 py-1.5 rounded-xl border border-obsidian-border">
          <ShieldCheck className="h-3.5 w-3.5 text-volt" />
          <span>Evidence-Based</span>
        </div>
      </div>

      {/* Message Feed */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-obsidian/20 to-obsidian/60 scroll-smooth"
      >
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}

        {/* Typing indicator */}
        {isStreaming && messages[messages.length - 1]?.content === "" && (
          <div className="flex items-center gap-2 text-xs font-bold text-volt animate-pulse pl-12">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            <span className="h-1.5 w-1.5 rounded-full bg-volt delay-100" />
            <span className="h-1.5 w-1.5 rounded-full bg-volt delay-200" />
            <span className="text-slate-muted font-normal text-[11px]">Coach is formulating advice...</span>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="p-4 border-t border-obsidian-border bg-obsidian/50">
        <ChatInput onSendMessage={handleSendMessage} disabled={isStreaming} />
      </div>
    </div>
  );
}
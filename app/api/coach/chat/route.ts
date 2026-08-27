import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildCoachSystemPrompt, DEFAULT_DEMO_CONTEXT } from "@/lib/ai/coachContext";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages = [] } = body;

    let athleteContext = DEFAULT_DEMO_CONTEXT;

    // Enrich with Supabase profile if authenticated
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (profile) {
          athleteContext = {
            ...athleteContext,
            athleteName: profile.full_name || "Athlete",
            goal: profile.fitness_goal || athleteContext.goal,
            experienceLevel: profile.experience_level || athleteContext.experienceLevel,
            calorieTarget: profile.calorie_target || athleteContext.calorieTarget,
            proteinTargetG: profile.protein_target_g || athleteContext.proteinTargetG,
          };
        }
      }
    } catch {
      // Use demo context
    }

    const systemPrompt = buildCoachSystemPrompt(athleteContext);

    // Fallback if no OpenAI Key
    if (!process.env.OPENAI_API_KEY) {
      const lastUserMsg = messages[messages.length - 1]?.content || "";
      const demoReply = generateDemoCoachReply(lastUserMsg, athleteContext);

      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          const chunks = demoReply.split(" ");
          for (const chunk of chunks) {
            controller.enqueue(encoder.encode(chunk + " "));
            await new Promise((r) => setTimeout(r, 35));
          }
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Transfer-Encoding": "chunked",
        },
      });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const openAiMessages = [
      { role: "system" as const, content: systemPrompt },
      ...messages.map((m: any) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: openAiMessages,
      temperature: 0.6,
      stream: true,
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of response) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) {
            controller.enqueue(encoder.encode(content));
          }
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (err: any) {
    console.error("[CoachChat] Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

function generateDemoCoachReply(question: string, ctx: any): string {
  const q = question.toLowerCase();
  if (q.includes("protein") || q.includes("eat") || q.includes("meal") || q.includes("calorie")) {
    return `Great nutrition focus! Based on your target of ${ctx.proteinTargetG}g protein and ${ctx.calorieTarget} kcal, I recommend anchoring your next meal around 40–45g of clean bioavailable protein (e.g. 180g grilled chicken breast or 200g wild salmon) paired with complex carbs. Your recent water average of ${ctx.recentHabits.avgWaterMl}ml is solid—keep hydration high to optimize nutrient delivery!`;
  }
  if (q.includes("squat") || q.includes("form") || q.includes("depth") || q.includes("knee")) {
    return `Your last squat session scored an exceptional ${ctx.recentWorkouts[0]?.formScore}% form accuracy! Remember the key biomechanical cue: initiate with hip hinge and knee abduction simultaneously, keeping your chest proud. As your joint angle crosses below 95°, pause for a crisp 0.5s isometric before driving through your mid-foot.`;
  }
  if (q.includes("recover") || q.includes("sore") || q.includes("sleep")) {
    return `Looking at your 7-day telemetry, you're averaging ${ctx.recentHabits.avgSleepHours} hours of sleep and your 5-day streak is holding strong! If you're feeling localized fatigue, prioritize 10 minutes of active mobility and 500ml electrolyte water before bed tonight. You're primed for tomorrow's split!`;
  }
  return `Solid question, ${ctx.athleteName}! With your current ${ctx.streakDays}-day streak and goal of ${ctx.goal}, consistency is your biggest multiplier. Keep progressive overload tracked on your next workout, hit your ${ctx.proteinTargetG}g protein mark today, and let's keep the momentum rolling! What exercise or goal are you tackling next?`;
}
import Link from "next/link";
import {
  Dumbbell,
  Camera,
  Activity,
  TrendingUp,
  ArrowRight,
  Zap,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Snap & Track",
    description:
      "Photograph any meal. Our AI identifies every food item and pulls verified USDA calorie and macro data not guesses.",
  },
  {
    icon: Dumbbell,
    title: "Personalized Plans",
    description:
      "Tell us your goal, equipment, and schedule. Get a detailed multi-week progressive training program built for you.",
  },
  {
    icon: Activity,
    title: "Live Form Analysis",
    description:
      "Real-time exercise feedback runs entirely in your browser instant joint angle tracking, rep counting, and form cues.",
  },
  {
    icon: TrendingUp,
    title: "Progress Insights",
    description:
      "Every workout, meal, and habit logged. A grounded weekly AI recap tells you exactly how you performed with real numbers.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-obsidian overflow-x-hidden">

      {/* Navbar */}
      <nav className="border-b border-obsidian-border px-6 py-4 sticky top-0 z-50 bg-obsidian/90 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-volt volt-glow">
              <Zap className="h-5 w-5 text-obsidian" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-black tracking-tight">
              Momentum<span className="text-volt">AI</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost text-sm px-4 py-2">Sign In</Link>
            <Link href="/signup" className="btn-volt text-sm px-4 py-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-6 pt-24 pb-20 text-center overflow-hidden">

        {/* Heartrate SVG motif */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" aria-hidden="true">
          <svg className="w-full max-w-5xl opacity-[0.045]" viewBox="0 0 1200 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <polyline points="0,100 120,100 180,100 220,20 260,180 300,100 340,100 380,60 420,140 460,100 500,100 560,100 600,30 630,170 660,100 700,100 760,100 800,55 840,145 880,100 920,100 1200,100" stroke="#CCFF00" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="none" />
          </svg>
        </div>

        {/* Radial volt glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(204,255,0,0.07) 0%, transparent 70%)" }} aria-hidden="true" />

        <div className="relative mx-auto max-w-3xl space-y-8 hero-entrance">


          {/* Headline — Nike-weight, max-tight tracking */}
          <h1 className="text-5xl font-black leading-none tracking-tighter lg:text-6xl xl:text-7xl" style={{ letterSpacing: "-0.04em" }}>
            Your fitness coach,{" "}
            <br className="hidden sm:block" />
            <span className="text-volt">powered by AI.</span>
          </h1>

          <p className="mx-auto max-w-lg text-lg text-slate-muted leading-relaxed">
            Snap meals. Generate workout plans. Get real-time form feedback. Track every habit. Weekly insights grounded in your actual numbers.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <Link href="/signup" id="hero-cta-signup" className="btn-volt px-8 py-4 text-base font-black cta-press">
              Start for free <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/login" className="btn-ghost px-8 py-4 text-base">Sign In</Link>
          </div>

          {/* Strava-style social proof */}
          <p className="text-xs tracking-wide" style={{ color: "#8E95A5" }}>
            <span className="text-white font-semibold">Join thousands</span> training smarter with AI-grounded coaching.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <div key={feature.title} className="card p-6 space-y-4 feature-card" style={{ animationDelay: `${i * 80}ms` }}>
              {/* Unified volt icon treatment */}
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-volt/10 border border-volt/15 text-volt">
                <feature.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-black text-white mb-2 text-base" style={{ letterSpacing: "-0.02em" }}>{feature.title}</h3>
                <p className="text-sm text-slate-muted leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Notice — visually distinguished trust signal */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="relative rounded-2xl border border-obsidian-border bg-obsidian-card overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-volt rounded-l-2xl" />
            <div className="flex items-start gap-4 p-5 pl-6">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-volt/10 border border-volt/20 mt-0.5">
                <Shield className="h-4 w-4 text-volt" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-volt">Health & Safety Notice</p>
                <p className="text-sm text-slate-muted leading-relaxed">
                  MomentumAI is a fitness guidance tool, not a substitute for professional medical or fitness advice. Always consult a qualified healthcare provider before starting any new exercise or nutrition program.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-obsidian-border px-6 py-8">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-muted">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-volt/10">
              <Zap className="h-3 w-3 text-volt" strokeWidth={2.5} />
            </div>
            <span>© 2026 MomentumAI. All rights reserved.</span>
          </div>
          <span>Nutrition data sourced from USDA FoodData Central.</span>
        </div>
      </footer>

      <style>{`
        .hero-entrance { animation: heroFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes heroFadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        .feature-card { animation: cardFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes cardFadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .cta-press:active { transform:scale(0.96); filter:brightness(0.88); transition:transform 0.08s ease,filter 0.08s ease; }
      `}</style>
    </main>
  );
}
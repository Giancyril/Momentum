import Link from "next/link";
import { Dumbbell, Camera, Brain, Activity, TrendingUp, ArrowRight, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Snap & Track",
    description: "Photograph any meal. Our AI identifies every food item and pulls verified USDA calorie and macro data — not guesses.",
    accent: "volt",
  },
  {
    icon: Dumbbell,
    title: "Personalized Plans",
    description: "Tell us your goal, equipment, and schedule. Get a detailed multi-week progressive training program built for you.",
    accent: "cyan",
  },
  {
    icon: Activity,
    title: "Live Form Analysis",
    description: "Real-time exercise feedback runs entirely in your browser — instant joint angle tracking, rep counting, and form cues.",
    accent: "volt",
  },
  {
    icon: TrendingUp,
    title: "Progress Insights",
    description: "Every workout, meal, and habit logged. A grounded weekly AI recap tells you exactly how you performed — with real numbers.",
    accent: "cyan",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-obsidian">
      {/* Navbar */}
      <nav className="border-b border-obsidian-border px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-volt">
              <Zap className="h-5 w-5 text-obsidian" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Pulse<span className="text-volt">AI</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="btn-ghost text-sm px-4 py-2"
            >
              Sign In
            </Link>
            <Link href="/signup" className="btn-volt text-sm px-4 py-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-20 pb-16 text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="metric-chip mx-auto w-fit">
            ⚡ AI-Powered — Zero Guesswork
          </div>
          <h1 className="text-5xl font-black leading-tight tracking-tight lg:text-6xl">
            Your fitness coach,{" "}
            <span className="text-volt-gradient">powered by AI</span>
          </h1>
          <p className="mx-auto max-w-xl text-lg text-slate-muted leading-relaxed">
            Snap meals. Generate workout plans. Get real-time form feedback.
            Track every habit. Weekly insights grounded in your actual numbers.
          </p>
          <div className="flex items-center justify-center gap-4 pt-2">
            <Link href="/signup" className="btn-volt px-6 py-3 text-base">
              Start for free <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/login" className="btn-ghost px-6 py-3 text-base">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="card p-6 space-y-4">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                  feature.accent === "volt"
                    ? "bg-volt/10 text-volt"
                    : "bg-cyan-metric/10 text-cyan-metric"
                }`}
              >
                <feature.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1.5">{feature.title}</h3>
                <p className="text-sm text-slate-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Notice */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-start gap-3 rounded-2xl border border-obsidian-border bg-obsidian-card p-5">
            <Shield className="h-5 w-5 shrink-0 text-slate-muted mt-0.5" />
            <p className="text-sm text-slate-muted leading-relaxed">
              <span className="font-semibold text-white">Important:</span>{" "}
              PulseAI is a fitness guidance tool, not a substitute for professional
              medical or fitness advice. Always consult a qualified healthcare provider
              before starting any new exercise or nutrition program.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-obsidian-border px-6 py-8">
        <div className="mx-auto max-w-6xl flex items-center justify-between text-sm text-slate-muted">
          <span>© 2026 PulseAI. All rights reserved.</span>
          <span>Nutrition data sourced from USDA FoodData Central.</span>
        </div>
      </footer>
    </main>
  );
}
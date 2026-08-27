import { Dumbbell, Camera, Activity, CheckSquare, BarChart2, ArrowRight } from "lucide-react";
import Link from "next/link";

const quickActions = [
  {
    icon: Camera,
    label: "Log a Meal",
    desc: "Snap a photo for instant macro breakdown",
    href: "/meals/scan",
    accent: "volt",
  },
  {
    icon: Dumbbell,
    label: "Start Workout",
    desc: "Follow your personalized plan",
    href: "/workouts",
    accent: "cyan",
  },
  {
    icon: Activity,
    label: "Live Form Check",
    desc: "Real-time camera exercise feedback",
    href: "/workouts/live",
    accent: "volt",
  },
  {
    icon: CheckSquare,
    label: "Log Habits",
    desc: "Water, sleep & daily check-ins",
    href: "/habits",
    accent: "cyan",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-muted">
          Good morning 👋
        </p>
        <h1 className="text-3xl font-black tracking-tight">Your Dashboard</h1>
        <p className="text-slate-muted text-sm">Everything in one place. Let&apos;s get after it.</p>
      </div>

      {/* Quick Actions */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-muted mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="card p-5 flex items-center gap-4 hover:border-volt/40 transition group"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                  action.accent === "volt"
                    ? "bg-volt/10 text-volt"
                    : "bg-cyan-metric/10 text-cyan-metric"
                }`}
              >
                <action.icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">{action.label}</p>
                <p className="text-xs text-slate-muted mt-0.5 truncate">{action.desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-muted group-hover:text-volt transition" />
            </Link>
          ))}
        </div>
      </section>

      {/* Insights CTA */}
      <Link
        href="/insights"
        className="card p-6 flex items-center gap-4 hover:border-volt/40 transition group"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-volt/10 text-volt">
          <BarChart2 className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm">Weekly Performance Insights</p>
          <p className="text-xs text-slate-muted mt-0.5">
            AI-generated recap grounded in your actual logged data
          </p>
        </div>
        <ArrowRight className="h-4 w-4 text-slate-muted group-hover:text-volt transition" />
      </Link>
    </div>
  );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Zap,
  LayoutDashboard,
  Camera,
  Dumbbell,
  Activity,
  CheckSquare,
  BarChart2,
  LogOut, Trophy, MessageSquare,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/meals", icon: Camera, label: "Meals" },
  { href: "/workouts", icon: Dumbbell, label: "Workouts" },
  { href: "/workouts/live", icon: Activity, label: "Live Form" },
  { href: "/habits", icon: CheckSquare, label: "Habits" },
  { href: "/body", icon: Activity, label: "Body Stats" },
  { href: "/achievements", icon: Trophy, label: "Achievements" },
  { href: "/coach", icon: MessageSquare, label: "AI Coach" },
  { href: "/analytics", icon: BarChart2, label: "Analytics" },
  { href: "/insights", icon: BarChart2, label: "Insights" },
  { href: "/meals/plan", icon: BarChart2, label: "Meal Plan" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-obsidian flex">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r border-obsidian-border flex flex-col">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-obsidian-border">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-volt">
              <Zap className="h-4 w-4 text-obsidian" />
            </div>
            <span className="font-black text-base tracking-tight">
              Momentum<span className="text-volt">AI</span>
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-volt text-obsidian font-bold"
                    : "text-slate-muted hover:bg-obsidian-hover hover:text-white"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Sign Out */}
        <div className="p-3 border-t border-obsidian-border">
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-muted hover:bg-obsidian-hover hover:text-white transition"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); }
    else { router.push("/dashboard"); router.refresh(); }
  };

  const inputClass =
    "w-full rounded-xl border border-obsidian-border bg-obsidian px-4 py-3 text-sm text-white placeholder-slate-muted outline-none transition focus:border-volt focus:ring-2 focus:ring-volt/20";

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8 auth-entrance">

        {/* Logo */}
        <div className="text-center space-y-2">

          <h1 className="text-2xl font-black tracking-tight" style={{ letterSpacing: "-0.03em" }}>Welcome back</h1>
          <p className="text-sm text-slate-muted">Sign in to your MomentumAI account</p>
        </div>

        {/* Form */}
        <div className="card p-8 space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-muted uppercase tracking-widest">Email</label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-muted uppercase tracking-widest">Password</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-muted hover:text-volt transition"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-coral-alert/10 border border-coral-alert/30 px-4 py-3 text-sm text-coral-alert">
                {error}
              </p>
            )}

            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="btn-volt w-full justify-center py-3.5 text-sm font-black tracking-tight cta-press disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-muted">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-volt font-bold hover:underline">Get started free</Link>
          </p>
        </div>
      </div>

      <style>{`
        .auth-entrance { animation: authFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes authFadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .cta-press:active { transform:scale(0.97); filter:brightness(0.88); }
        input:focus { box-shadow: 0 0 0 2px rgba(204,255,0,0.15); }
      `}</style>
    </div>
  );
}
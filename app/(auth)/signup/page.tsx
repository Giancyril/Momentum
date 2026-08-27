"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff, CheckCircle, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const supabase = createClient();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) { setError(error.message); setLoading(false); }
    else { setSuccess(true); }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center space-y-5 card p-10 auth-entrance">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-volt/10 border border-volt/30">
            <CheckCircle className="h-7 w-7 text-volt" />
          </div>
          <h2 className="text-2xl font-black" style={{ letterSpacing: "-0.03em" }}>Check your email</h2>
          <p className="text-sm text-slate-muted leading-relaxed">
            We sent a confirmation link to <span className="text-white font-semibold">{email}</span>.
            Click it to activate your account and start training.
          </p>
          <Link href="/login" className="btn-volt inline-flex justify-center px-6 py-3 text-sm w-full">
            Back to Sign In
          </Link>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-obsidian-border bg-obsidian px-4 py-3 text-sm text-white placeholder-slate-muted outline-none transition focus:border-volt focus:ring-2 focus:ring-volt/20";

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8 auth-entrance">

        {/* Logo + header */}
        <div className="text-center space-y-3">

          <div>
            <h1 className="text-2xl font-black tracking-tight" style={{ letterSpacing: "-0.03em" }}>
              Start training smarter
            </h1>
            <p className="text-sm text-slate-muted mt-1">Create your free MomentumAI account</p>
          </div>
          {/* Strava-style trust line */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-volt/15 bg-volt/5 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            <span className="text-xs font-semibold text-volt">Join thousands training smarter</span>
          </div>
        </div>

        {/* Form card */}
        <div className="card p-8 space-y-5">
          <form onSubmit={handleSignup} className="space-y-4">

            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-muted uppercase tracking-widest">Full Name</label>
              <input
                id="signup-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Alex Johnson"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-muted uppercase tracking-widest">Email</label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-muted uppercase tracking-widest">Password</label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="Min. 8 characters"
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
              id="signup-submit"
              type="submit"
              disabled={loading}
              className="btn-volt w-full justify-center py-3.5 text-sm font-black tracking-tight cta-press disabled:opacity-60"
            >
              {loading ? "Creating account..." : <><span>Create Account</span> <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>

          {/* Fine print — MomentumAI renamed */}
          <p className="text-center text-xs text-slate-muted leading-relaxed">
            By signing up you agree to our Terms of Service.{" "}
            MomentumAI is a fitness guidance tool — always consult a qualified professional for medical advice.
          </p>

          <p className="text-center text-sm text-slate-muted">
            Already have an account?{" "}
            <Link href="/login" className="text-volt font-bold hover:underline">Sign in</Link>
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
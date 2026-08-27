"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff, CheckCircle } from "lucide-react";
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

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center space-y-5 card p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-volt/10">
            <CheckCircle className="h-7 w-7 text-volt" />
          </div>
          <h2 className="text-2xl font-black">Check your email</h2>
          <p className="text-sm text-slate-muted leading-relaxed">
            We sent a confirmation link to <span className="text-white font-semibold">{email}</span>.
            Click it to activate your account and start training.
          </p>
          <Link href="/login" className="btn-volt inline-flex justify-center px-6 py-3 text-sm">
            Back to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-volt">
            <Zap className="h-6 w-6 text-obsidian" />
          </div>
          <h1 className="text-2xl font-black">Start training smarter</h1>
          <p className="text-sm text-slate-muted">Create your free PulseAI account</p>
        </div>

        <div className="card p-8 space-y-5">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-muted uppercase tracking-wider">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Alex Johnson"
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-4 py-3 text-sm text-white placeholder-slate-muted outline-none focus:border-volt transition"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-muted uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-obsidian-border bg-obsidian px-4 py-3 text-sm text-white placeholder-slate-muted outline-none focus:border-volt transition"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-muted uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="Min. 8 characters"
                  className="w-full rounded-xl border border-obsidian-border bg-obsidian px-4 py-3 pr-11 text-sm text-white placeholder-slate-muted outline-none focus:border-volt transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-muted hover:text-white transition"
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
              type="submit"
              disabled={loading}
              className="btn-volt w-full justify-center py-3 text-sm disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create Account — It's Free"}
            </button>
          </form>

          <p className="text-center text-xs text-slate-muted leading-relaxed">
            By signing up you agree to our Terms of Service. PulseAI is a fitness
            guidance tool — always consult a qualified professional for medical advice.
          </p>

          <p className="text-center text-sm text-slate-muted">
            Already have an account?{" "}
            <Link href="/login" className="text-volt font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
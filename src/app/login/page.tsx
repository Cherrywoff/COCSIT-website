"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Lock, Mail, Loader2, AlertCircle, ShieldAlert, Award, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Redirect if already logged in locally
  useEffect(() => {
    const storedUser = localStorage.getItem("cocsit_admin_user");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        if (user.role === "ADMIN") {
          router.push("/admin");
        }
      } catch (e) {
        localStorage.removeItem("cocsit_admin_user");
      }
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Query UserProfile directly matching email and password
      const { data: profile, error: dbError } = await supabase
        .from("UserProfile")
        .select("*")
        .eq("email", email.trim())
        .eq("password", password.trim())
        .maybeSingle();

      if (dbError) {
        setError("Database connection error. Please try again.");
        setLoading(false);
        return;
      }

      if (!profile) {
        setError("Invalid email address or password.");
        setLoading(false);
        return;
      }

      const staffRoles = ["ADMIN", "PRINCIPAL", "HOD", "TEACHER", "STUDENT"];
      if (!staffRoles.includes(profile.role)) {
        setError("Access Denied: Invalid portal role.");
        setLoading(false);
        return;
      }

      // Success, store session in localStorage
      localStorage.setItem(
        "cocsit_admin_user",
        JSON.stringify({
          id: profile.id,
          name: profile.name,
          email: profile.email,
          role: profile.role,
        })
      );

      router.push("/admin");
      router.refresh();
    } catch (err) {
      console.error("Login error:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-brand-obsidian px-4 py-12 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-[20%] left-[20%] w-[450px] h-[450px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[450px] h-[450px] bg-brand-indigo/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Brand Header */}
        <div className="text-center space-y-4">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-indigo to-brand-gold p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-brand-obsidian rounded-[14px] flex items-center justify-center font-display font-bold text-xl text-brand-gold">
                C
              </div>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-xl leading-tight text-white tracking-wide group-hover:text-brand-gold transition-colors duration-300">
                COCSIT Latur
              </span>
              <span className="text-[10px] text-zinc-500 font-sans tracking-widest uppercase">
                Portal Login
              </span>
            </div>
          </Link>
          <h2 className="font-display font-black text-2xl text-white tracking-tight pt-2">
            Sign In to Portal
          </h2>
        </div>

        {/* Login Form Container */}
        <div className="glass-card rounded-3xl p-8 border border-zinc-800/80 shadow-2xl">
          {error && (
            <div className="flex items-start gap-2.5 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl mb-5 animate-fade-in">
              <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  placeholder="admin@cocsit.edu"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-zinc-400">Password</label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full bg-brand-obsidian border border-zinc-800 focus:border-brand-gold rounded-xl pl-11 pr-11 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                  placeholder="••••••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4.5 h-4.5" />
                  ) : (
                    <Eye className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying Identity...
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </form>
        </div>

        {/* Back Link */}
        <div className="text-center pt-2">
          <Link
            href="/"
            className="text-xs font-semibold text-zinc-500 hover:text-brand-gold transition-colors"
          >
            ← Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}

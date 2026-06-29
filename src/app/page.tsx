"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-dark-950">
      {/* Cinematic animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary-900/40 via-dark-950 to-dark-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-violet-900/20 via-transparent to-transparent" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-br from-primary-500/25 to-violet-500/15 rounded-full blur-[100px] animate-float" />
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-gradient-to-br from-blue-500/20 to-cyan-500/10 rounded-full blur-[90px] animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-[-5%] left-[20%] w-[450px] h-[450px] bg-gradient-to-br from-accent-500/15 to-pink-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: "4s" }} />
      <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 rounded-full blur-[80px] animate-float" style={{ animationDelay: "1s" }} />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="hidden lg:flex flex-col gap-8 text-white p-8 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 via-primary-500 to-violet-500 flex items-center justify-center shadow-2xl shadow-primary-500/40">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">BankHub</h1>
              <p className="text-sm text-white/50 tracking-wide uppercase">Banking Management System</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl font-extrabold leading-[1.1] text-balance tracking-tight">
              Manage Saudi Arabian banks with{" "}
              <span className="bg-gradient-to-r from-primary-300 via-violet-300 to-accent-300 bg-clip-text text-transparent">
                next-generation
              </span>{" "}
              precision
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-md">
              A complete internal platform for customer management, document
              processing, automated verification, and PDF/Excel operations
              across 8 major banks.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: Shield, text: "Secure role-based access control", color: "from-emerald-400/20 to-emerald-500/10", iconColor: "text-emerald-300" },
              { icon: CheckCircle2, text: "Automated bank verification system", color: "from-blue-400/20 to-blue-500/10", iconColor: "text-blue-300" },
              { icon: Sparkles, text: "Modern, responsive, fast interface", color: "from-violet-400/20 to-violet-500/10", iconColor: "text-violet-300" },
            ].map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-4 text-white/80 animate-slide-in"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div className={cn("w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center border border-white/10 shadow-lg", feature.color)}>
                  <feature.icon className={cn("w-5 h-5", feature.iconColor)} />
                </div>
                <span className="text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-4">
            {["Al Rajhi", "Alinma", "Riyad", "AlAhli", "Albilad", "Fransi", "ANB", "AlJazira"].map(
              (bank) => (
                <span
                  key={bank}
                  className="px-3 py-1.5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-xs text-white/50 hover:bg-white/10 hover:text-white/80 hover:border-white/20 transition-all duration-300"
                >
                  {bank}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="relative animate-slide-up">
          {/* Glow behind card */}
          <div className="absolute -inset-1 bg-gradient-to-br from-primary-500/20 via-violet-500/10 to-accent-500/10 rounded-[2.5rem] blur-xl" />
          <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 relative">
            <div className="lg:hidden flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-violet-500 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-dark-900">BankHub</h1>
                <p className="text-xs text-dark-500">Banking Management System</p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-dark-900 tracking-tight">Welcome back</h2>
              <p className="text-sm text-dark-500 mt-2">
                Sign in to access your dashboard
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-dark-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@bankhub.sa"
                    className="input-field pl-12"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-dark-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-12 pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-primary-500 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded-lg border-dark-300 text-primary-600 focus:ring-primary-400 focus:ring-offset-0"
                  />
                  <span className="text-sm text-dark-500 group-hover:text-dark-700 transition-colors">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 text-base disabled:opacity-60 shadow-xl shadow-primary-500/25"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-dark-100/60">
              <div className="flex items-center justify-center gap-2 text-xs text-dark-400">
                <Shield className="w-4 h-4 text-primary-400" />
                <span>Internal use only — Authorized personnel</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

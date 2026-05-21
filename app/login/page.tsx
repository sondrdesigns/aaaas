"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";
import {
  UserCircle,
  ShieldCheck,
  Users,
  ArrowRight,
  LogIn,
  CheckCircle2,
} from "lucide-react";
import type { Role } from "@/lib/store";

type Mode = "fellow" | "admin" | "guest";

const modes: { id: Mode; label: string; icon: typeof UserCircle }[] = [
  { id: "fellow", label: "Fellow", icon: UserCircle },
  { id: "admin", label: "Admin", icon: ShieldCheck },
  { id: "guest", label: "Guest", icon: Users },
];

const demoCreds: Record<"fellow" | "admin", { email: string; password: string }> =
  {
    fellow: { email: "helen.chu@aaaas.org", password: "fellow2026" },
    admin: { email: "admin@aaaas.org", password: "admin2026" },
  };

function dashboardFor(role: Role) {
  return role === "admin" ? "/admin" : "/portal";
}

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const { user, ready, login, loginAsGuest } = useAuth();

  const initialMode = (params.get("role") as Mode) || "fellow";
  const [mode, setMode] = useState<Mode>(
    ["fellow", "admin", "guest"].includes(initialMode) ? initialMode : "fellow"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Already signed in
  if (ready && user) {
    return (
      <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm text-center">
        <CheckCircle2 size={40} className="mx-auto text-brand-primary mb-4" />
        <h3 className="text-xl font-bold text-brand-primary mb-1">
          You&apos;re signed in
        </h3>
        <p className="text-sm text-text-muted mb-6">
          Signed in as <strong>{user.name}</strong> ({user.role}).
        </p>
        <Link href={dashboardFor(user.role)}>
          <Button className="w-full">
            Go to {user.role === "admin" ? "Admin Console" : "My Portal"}
          </Button>
        </Link>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error || "Unable to sign in.");
      return;
    }
    router.push(mode === "admin" ? "/admin" : "/portal");
  }

  function handleGuest() {
    loginAsGuest();
    router.push("/portal");
  }

  function fillDemo() {
    if (mode === "guest") return;
    setEmail(demoCreds[mode].email);
    setPassword(demoCreds[mode].password);
    setError("");
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Mode selector */}
      <div className="grid grid-cols-3 border-b border-slate-200">
        {modes.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id);
                setError("");
              }}
              className={`flex flex-col items-center gap-1.5 py-4 text-sm font-semibold transition-colors ${
                active
                  ? "bg-brand-primary text-white"
                  : "bg-surface-muted text-text-muted hover:bg-surface-tint"
              }`}
            >
              <m.icon size={20} />
              {m.label}
            </button>
          );
        })}
      </div>

      <div className="p-8">
        {mode === "guest" ? (
          <div className="text-center">
            <h3 className="text-xl font-bold text-brand-primary mb-2">
              Continue as a Guest
            </h3>
            <p className="text-sm text-text-muted mb-6 leading-relaxed">
              Guest access lets you explore the Academy, the Annual Summit, the
              Summer Academies, and the Congressional Fellows program, and
              browse our member directory.
            </p>
            <Button className="w-full" onClick={handleGuest}>
              Enter as Guest <ArrowRight size={16} className="ml-1.5" />
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-xl font-bold text-brand-primary text-center mb-1">
              {mode === "admin" ? "Administrator Sign In" : "Fellow Sign In"}
            </h3>
            <p className="text-sm text-text-muted text-center mb-4">
              {mode === "admin"
                ? "Academy staff access to the admin console."
                : "Access your Fellow portal and member tools."}
            </p>

            <div>
              <label className="block text-sm font-medium text-text-main mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-surface-muted border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
                placeholder="you@aaaas.org"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-main mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-surface-muted border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full">
              <LogIn size={16} className="mr-1.5" /> Sign In
            </Button>

            <div className="mt-3 rounded-lg bg-surface-tint border border-blue-100 p-3 text-xs text-text-muted">
              <p className="font-semibold text-brand-primary mb-1">
                Demo credentials
              </p>
              <p>
                {demoCreds[mode].email} / {demoCreds[mode].password}
              </p>
              <button
                type="button"
                onClick={fillDemo}
                className="mt-1.5 font-semibold text-brand-primary hover:underline"
              >
                Fill in demo credentials
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface-muted">
      <section className="pt-32 md:pt-40 pb-10 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <span className="inline-block mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">
            Login Portal
          </span>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-text-main">
            Welcome to the AAAAS Portal
          </h1>
        </div>
      </section>

      <section className="py-16 flex-grow">
        <div className="container mx-auto px-4 md:px-6 max-w-md">
          <Suspense
            fallback={
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-text-muted">
                Loading…
              </div>
            }
          >
            <LoginInner />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

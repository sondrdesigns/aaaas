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
      <div className="bg-surface-light p-10 rounded-md border border-rule text-center">
        <CheckCircle2 size={40} className="mx-auto text-brand-primary mb-4" />
        <h2 className="text-xl font-medium text-brand-primary mb-1">
          You&apos;re signed in
        </h2>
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
    <div className="bg-surface-light rounded-md border border-rule overflow-hidden">
      {/* Mode selector */}
      <div className="grid grid-cols-3 border-b border-rule">
        {modes.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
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
            <h2 className="text-xl font-medium text-brand-primary mb-2">
              Continue as a Guest
            </h2>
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
            <h2 className="text-xl font-medium text-brand-primary text-center mb-1">
              {mode === "admin" ? "Administrator Sign In" : "Fellow Sign In"}
            </h2>
            <p className="text-sm text-text-muted text-center mb-4">
              {mode === "admin"
                ? "Academy staff access to the admin console."
                : "Access your Fellow portal and member tools."}
            </p>

            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-text-main mb-1"
              >
                Email address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                required
                aria-describedby={error ? "login-error" : undefined}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-paper border border-brand-primary/40 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-brass-deep"
                placeholder="you@aaaas.org"
              />
            </div>
            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-text-main mb-1"
              >
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "login-error" : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-paper border border-brand-primary/40 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-brass-deep"
                              />
            </div>

            {error && (
              <p
                id="login-error"
                role="alert"
                className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-md px-3 py-2"
              >
                {error}
              </p>
            )}

            <Button type="submit" className="w-full">
              <LogIn size={16} className="mr-1.5" /> Sign In
            </Button>

            <div className="mt-3 rounded-md bg-surface-muted border border-rule p-3 text-xs text-text-muted">
              <p className="font-semibold text-brand-primary mb-1">
                Demo credentials
              </p>
              <p>
                {demoCreds[mode].email} / {demoCreds[mode].password}
              </p>
              <button
                type="button"
                onClick={fillDemo}
                className="mt-1 inline-block py-2 text-sm font-semibold text-brand-primary underline underline-offset-4 decoration-brass hover:decoration-brand-primary"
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
      <section className="pt-14 md:pt-16 pb-10 bg-paper paper-grain border-b border-rule">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <span className="label inline-block mb-3 text-brass-deep">
            Login Portal
          </span>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-text-main">
            Welcome to the AAAAS Portal
          </h1>
        </div>
      </section>

      <section className="py-16 flex-grow">
        <div className="container mx-auto px-4 md:px-6 max-w-md">
          <Suspense
            fallback={
              <div className="bg-surface-light rounded-md border border-rule p-8 text-center text-text-muted">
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

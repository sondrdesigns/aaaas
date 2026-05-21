"use client";

/**
 * Demo authentication for the AAAAS portal.
 *
 * Sessions are stored in localStorage. Credentials are validated against the
 * demo user store (lib/store.ts). Three roles: fellow, admin, guest.
 * Guests sign in with one click and have no stored account.
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ensureSeeded, findUserByEmail, type Role } from "./store";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

interface AuthContextValue {
  user: SessionUser | null;
  ready: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  loginAsGuest: () => void;
  logout: () => void;
}

const SESSION_KEY = "aaaas_session_v1";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    ensureSeeded();
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw) as SessionUser);
    } catch {
      /* ignore corrupt session */
    }
    setReady(true);
  }, []);

  function persist(next: SessionUser | null) {
    setUser(next);
    if (typeof window === "undefined") return;
    if (next) window.localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    else window.localStorage.removeItem(SESSION_KEY);
  }

  function login(email: string, password: string) {
    const match = findUserByEmail(email);
    if (!match || match.password !== password) {
      return { ok: false, error: "Incorrect email or password." };
    }
    persist({
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
    });
    return { ok: true };
  }

  function loginAsGuest() {
    persist({
      id: "guest",
      name: "Guest Visitor",
      email: "guest@aaaas.org",
      role: "guest",
    });
  }

  function logout() {
    persist(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, ready, login, loginAsGuest, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}

export const roleLabel: Record<Role, string> = {
  fellow: "Fellow",
  admin: "Administrator",
  guest: "Guest",
};

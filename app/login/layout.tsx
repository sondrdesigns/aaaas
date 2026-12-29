import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Member Sign-In",
  description: "Sign in to the AAAAS member portal as a Fellow, administrator, or guest.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

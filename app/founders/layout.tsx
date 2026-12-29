import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Founders",
  description: "The founders and advisor of the Asian American Academy of Arts and Sciences.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

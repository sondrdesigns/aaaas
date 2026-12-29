import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Member Portal",
  description: "The AAAAS member portal.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

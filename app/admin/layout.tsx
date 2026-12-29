import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Console",
  description: "The AAAAS administrator console.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News and Announcements",
  description: "News and announcements from the Asian American Academy of Arts and Sciences.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

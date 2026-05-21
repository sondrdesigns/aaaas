import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/lib/auth";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AAAAS | Asian American Academy of Arts and Sciences",
  description:
    "The premier honoring society and leadership platform for Asian Americans — Annual Summit, Summer Academies, and the Congressional Fellows program.",
  keywords: [
    "Asian American Academy",
    "Asian American leadership",
    "Honoring Society",
    "Summer Academy",
    "Congressional Fellows",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-text-main">
        <AuthProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}

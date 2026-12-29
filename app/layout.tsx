import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/lib/auth";
import ScrollReveal from "@/components/layout/ScrollReveal";

const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AAAAS | Asian American Academy of Arts and Sciences",
    template: "%s | AAAAS",
  },
  description:
    "An honoring society for Asian American achievement in the arts, sciences, humanities, and public service. Summer Academy, Congressional Fellows D.C. internship, and the Annual Summit.",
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
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealOk)d.classList.remove('reveal-ready')},5000)",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-text-main">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand-primary focus:px-5 focus:py-3 focus:font-ui focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>
        <ScrollReveal />
        <AuthProvider>
          <Navbar />
          <main id="main" tabIndex={-1} className="flex-grow focus:outline-none">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}

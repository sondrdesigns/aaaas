import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <div className="text-2xl font-bold tracking-tight text-white">
                A<span className="text-brand-accent">A</span>AAS
              </div>
              <div className="text-[0.6rem] uppercase tracking-widest text-blue-200 font-medium mt-0.5">
                Asian American Academy
              </div>
            </Link>
            <p className="text-sm text-blue-100/80 leading-relaxed border-l-2 border-brand-accent pl-4">
              The premier honoring society and leadership platform celebrating
              Asian American excellence.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent mb-5">
              Programs
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/summer-academy"
                  className="text-sm text-blue-100/80 hover:text-white transition-colors"
                >
                  Summer Academy
                </Link>
              </li>
              <li>
                <Link
                  href="/summit"
                  className="text-sm text-blue-100/80 hover:text-white transition-colors"
                >
                  Annual Summit
                </Link>
              </li>
              <li>
                <Link
                  href="/#congressional-fellows"
                  className="text-sm text-blue-100/80 hover:text-white transition-colors"
                >
                  Congressional Fellows
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/founders"
                  className="text-sm text-blue-100/80 hover:text-white transition-colors"
                >
                  Our Founders
                </Link>
              </li>
              <li>
                <Link
                  href="/fellows"
                  className="text-sm text-blue-100/80 hover:text-white transition-colors"
                >
                  Inaugural Fellows
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="text-sm text-blue-100/80 hover:text-white transition-colors"
                >
                  News &amp; Announcements
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-sm text-blue-100/80 hover:text-white transition-colors"
                >
                  Login Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent mb-5">
              Connect
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-blue-100/80">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-brand-accent" />
                <span>contact@aaaas.org</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-blue-100/80">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-brand-accent" />
                <span>
                  Headquarters
                  <br />
                  Washington, D.C.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/15 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-blue-200/70">
            &copy; {currentYear} Asian American Academy of Arts and Sciences.
            All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-xs text-blue-200/70 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-blue-200/70 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/accessibility"
              className="text-xs text-blue-200/70 hover:text-white transition-colors"
            >
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

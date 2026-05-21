"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, LogOut, LayoutDashboard, UserCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";

const navLinks = [
  { href: "/summer-academy", label: "Summer Academy" },
  { href: "/summit", label: "Annual Summit" },
  { href: "/fellows", label: "Fellows" },
  { href: "/founders", label: "Our Founders" },
  { href: "/news", label: "News" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const dashboardHref = user?.role === "admin" ? "/admin" : "/portal";

  function handleSignOut() {
    logout();
    router.push("/");
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white ${
        isScrolled ? "shadow-md" : "border-b border-slate-100"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? "py-2" : "py-3"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/logo.png"
              alt="AAAAS"
              className={`w-auto object-contain transition-all duration-300 ${
                isScrolled ? "h-9" : "h-11"
              }`}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove(
                  "hidden"
                );
              }}
            />
            <div className="hidden leading-tight">
              <div className="text-xl font-bold tracking-tight text-brand-primary">
                A<span className="text-brand-accent">A</span>AAS
              </div>
              <div className="text-[0.55rem] uppercase tracking-widest text-text-muted">
                Asian American Academy
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[15px] font-medium transition-colors hover:text-brand-primary ${
                  pathname === link.href
                    ? "text-brand-primary"
                    : "text-text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Account area */}
          <div className="hidden lg:flex items-center gap-3">
            {ready && user ? (
              <>
                <Link
                  href={dashboardHref}
                  className="inline-flex items-center gap-2 rounded-md bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  <LayoutDashboard size={16} />
                  {user.role === "admin" ? "Admin Console" : "My Portal"}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-surface-tint hover:text-brand-primary"
                  title={`Signed in as ${user.name}`}
                >
                  <LogOut size={15} />
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-md bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                <UserCircle size={16} />
                Login Portal
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-brand-primary p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white shadow-lg px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2.5 text-base font-medium ${
                pathname === link.href
                  ? "bg-surface-tint text-brand-primary"
                  : "text-text-main"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 pt-3 border-t border-slate-100 flex flex-col gap-2">
            {ready && user ? (
              <>
                <Link
                  href={dashboardHref}
                  className="rounded-md bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  {user.role === "admin" ? "Admin Console" : "My Portal"}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-text-muted"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-md bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Login Portal
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

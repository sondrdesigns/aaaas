"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth";

const navLinks = [
  { href: "/summer-academy", label: "Summer Academy" },
  { href: "/congressional-fellows", label: "Congressional Fellows" },
  { href: "/summit", label: "Annual Summit" },
  { href: "/fellows", label: "Fellows" },
  { href: "/founders", label: "Founders" },
  { href: "/news", label: "News" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const dashboardHref = user?.role === "admin" ? "/admin" : "/portal";
  const dashboardLabel = user?.role === "admin" ? "Admin console" : "My portal";

  function handleSignOut() {
    logout();
    router.push("/");
  }

  const linkCls = (href: string) =>
    `font-ui text-[0.82rem] font-medium tracking-wide py-2.5 border-b-2 whitespace-nowrap transition-colors ${
      pathname === href
        ? "border-brass-deep text-brand-primary"
        : "border-transparent text-text-muted hover:text-brand-primary hover:border-rule"
    }`;

  const left = navLinks.slice(0, 3);
  const right = navLinks.slice(3);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-rule">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-[4.75rem]">
          {/* left links */}
          <nav
            className="hidden lg:flex items-center justify-between pr-8 xl:pr-12"
            aria-label="Primary"
          >
            {left.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <span className="lg:hidden" aria-hidden />

          {/* centered seal */}
          <Link
            href="/"
            aria-label="Asian American Academy of Arts and Sciences, home"
            className="justify-self-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt=""
              width={56}
              height={56}
              className="h-12 w-12 md:h-14 md:w-14 object-contain"
            />
          </Link>

          {/* right links + account */}
          <div className="hidden lg:flex items-center justify-between gap-5 pl-8 xl:pl-12">
            {right.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls(l.href)}>
                {l.label}
              </Link>
            ))}
            {ready && user ? (
              <div className="flex items-center gap-3">
                <Link
                  href={dashboardHref}
                  className="font-ui text-sm font-semibold bg-brand-primary text-paper px-4 py-2 hover:bg-brand-dark transition-colors whitespace-nowrap"
                >
                  {dashboardLabel}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="font-ui text-sm font-medium text-text-muted hover:text-brand-primary underline underline-offset-4 decoration-rule whitespace-nowrap"
                  title={`Signed in as ${user.name}`}
                >
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="font-ui text-sm font-semibold border border-brand-primary/70 text-brand-primary px-4 py-2 hover:bg-brand-primary hover:text-paper transition-colors whitespace-nowrap"
              >
                Member sign-in
              </Link>
            )}
          </div>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden justify-self-end text-brand-primary p-2 -mr-2"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-rule bg-paper px-5 py-5 flex flex-col">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`py-3 border-b border-rule/70 text-lg ${
                pathname === l.href ? "text-brand-primary font-medium" : "text-text-main"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-5 flex flex-col gap-2 font-ui">
            {ready && user ? (
              <>
                <Link
                  href={dashboardHref}
                  className="bg-brand-primary px-4 py-3 text-center text-sm font-semibold text-paper"
                >
                  {dashboardLabel}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="border border-rule px-4 py-3 text-sm font-medium text-text-muted"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="bg-brand-primary px-4 py-3 text-center text-sm font-semibold text-paper"
              >
                Member sign-in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

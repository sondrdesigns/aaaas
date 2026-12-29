import Link from "next/link";

const programs = [
  { href: "/summer-academy", label: "Summer Academy" },
  { href: "/congressional-fellows", label: "Congressional Fellows" },
  { href: "/summit", label: "Annual Summit" },
];
const academy = [
  { href: "/fellows", label: "Fellows" },
  { href: "/founders", label: "Founders" },
  { href: "/news", label: "News" },
  { href: "/login", label: "Member sign-in" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const col =
    "inline-block py-1.5 font-ui text-sm text-paper/75 hover:text-paper transition-colors";

  return (
    <footer className="bg-brand-dark text-paper">
      <div className="h-[3px] bg-brass" />
      <div className="container mx-auto px-5 md:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          <div className="md:col-span-12 lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt=""
                className="h-16 w-16 object-contain rounded-full bg-paper p-0.5"
              />
              <div className="text-2xl leading-tight">
                Asian American Academy
                <br />
                of Arts and Sciences
              </div>
            </div>
            <p className="italic text-paper/70 max-w-sm">
              Where excellence is recognized. Where legacy is established.
            </p>
          </div>

          <div className="md:col-span-4 lg:col-span-2 lg:col-start-7">
            <h2 className="label text-brass mb-5">Programs</h2>
            <ul className="space-y-0.5">
              {programs.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={col}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h2 className="label text-brass mb-5">The Academy</h2>
            <ul className="space-y-0.5">
              {academy.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={col}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2">
            <h2 className="label text-brass mb-5">Contact</h2>
            <p className="font-ui text-sm text-paper/75 leading-relaxed break-words">
              contact@aaaas.org
              <br />
              Washington, D.C.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-paper/15 flex flex-col md:flex-row justify-between gap-4 font-ui text-xs text-paper/60">
          <p>
            &copy; {year} Asian American Academy of Arts and Sciences. All
            rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="inline-block py-2 hover:text-paper">Privacy</Link>
            <Link href="/terms" className="inline-block py-2 hover:text-paper">Terms</Link>
            <Link href="/accessibility" className="inline-block py-2 hover:text-paper">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

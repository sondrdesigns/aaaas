"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ComingSoon } from "@/components/ui/ComingSoon";
import Hero from "@/components/home/Hero";
import { siteContent } from "@/lib/data";
import { getContent, type SiteContentState } from "@/lib/store";
import { useStore } from "@/lib/useStore";

const SEED: SiteContentState = {
  missionStatement: siteContent.missionStatement,
  aboutAAAAS: siteContent.aboutAAAAS,
  foundersIntro: siteContent.foundersIntro,
  founderBios: {},
};

const programs = [
  {
    numeral: "I",
    title: "Summer Academy",
    kicker: "High school students, with Columbia University",
    text: "A summer program in leadership and the liberal arts, taught with Columbia and mentored by AAAAS Fellows.",
    href: "/summer-academy",
    status: "Approved",
    soon: false,
  },
  {
    numeral: "II",
    title: "Congressional Fellows",
    kicker: "Early-career leaders, in Washington, D.C.",
    text: "A D.C. internship program that places rising leaders beside established figures in public service.",
    href: "/congressional-fellows",
    status: "Announced",
    soon: false,
  },
  {
    numeral: "III",
    title: "Annual Summit",
    kicker: "Fellows, alumni, and supporters",
    text: "The yearly convening where each class of Fellows is formally inducted into the Academy.",
    href: "/summit",
    status: "Date",
    soon: true,
  },
];

const principles = [
  {
    title: "Recognition",
    text: "We honor achievement across the arts, sciences, humanities, business, and public service.",
  },
  {
    title: "Mentorship",
    text: "Fellows teach and guide students and young professionals, directly and in person.",
  },
  {
    title: "Public life",
    text: "From a high school classroom to a congressional office, we prepare leaders to serve.",
  },
];

const portalRoles = [
  {
    title: "Fellows",
    text: "Programs, the member directory, and the messaging center.",
    href: "/login?role=fellow",
  },
  {
    title: "Administrators",
    text: "Post announcements, edit content, and onboard new Fellows.",
    href: "/login?role=admin",
  },
  {
    title: "Guests",
    text: "Look around the Academy, its Summit, and its programs.",
    href: "/login?role=guest",
  },
];

export default function Home() {
  const v = useStore();
  const [content, setContent] = useState<SiteContentState>(SEED);

  useEffect(() => {
    setContent(getContent());
  }, [v]);

  return (
    <div>
      <Hero />

      {/* Mission: the charter */}
      <section id="mission" className="border-b border-rule scroll-mt-20 paper-grain">
        <div className="container mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="relative mx-auto max-w-4xl border border-brand-primary bg-surface-light p-2 md:p-3 shadow-[0_30px_60px_-30px_rgba(23,33,58,0.35)]">
            <div className="relative border border-brass/80 px-5 py-12 md:px-20 md:py-20 text-center">
              {[
                "-top-[5px] -left-[5px]",
                "-top-[5px] -right-[5px]",
                "-bottom-[5px] -left-[5px]",
                "-bottom-[5px] -right-[5px]",
              ].map((pos) => (
                <span
                  key={pos}
                  aria-hidden
                  className={`absolute ${pos} h-2.5 w-2.5 rotate-45 bg-brass`}
                />
              ))}
              <span className="label text-brass-deep">Our mission</span>
              <p className="mt-8 text-[1.2rem] sm:text-[1.45rem] md:text-[1.9rem] leading-[1.5] text-brand-primary text-balance">
                {content.missionStatement}
              </p>
              <div className="mt-12 flex flex-col items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt=""
                  className="h-16 w-16 object-contain"
                />
                <span className="label !text-[0.62rem] text-text-muted">
                  Asian American Academy of Arts and Sciences
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs: catalogue */}
      <section id="programs" className="border-b border-rule scroll-mt-20 bg-surface-muted">
        <div className="container mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="text-center mb-14">
            <span className="label block mb-5 text-brass-deep">Programs</span>
            <h2
              data-reveal
              className="text-3xl md:text-5xl leading-[1.08] text-brand-primary"
            >
              Three ways into the Academy.
            </h2>
          </div>

          <ol className="border-t-[3px] border-double border-brand-primary">
            {programs.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                style={{ transitionDelay: `${i * 110}ms` }}
                className="border-b border-rule"
              >
                <Link
                  href={p.href}
                  className="group grid grid-cols-12 gap-x-4 gap-y-3 py-8 md:py-11 px-3 md:px-5 -mx-3 md:-mx-5 items-baseline transition-colors duration-300 hover:bg-brand-primary"
                >
                  <span className="col-span-2 md:col-span-1 text-3xl italic text-brass-deep transition-colors group-hover:text-brass">
                    {p.numeral}
                  </span>
                  <div className="col-span-10 md:col-span-4">
                    <h3 className="text-3xl md:text-4xl text-brand-primary transition-colors group-hover:text-paper">
                      {p.title}
                    </h3>
                    <p className="label !text-[0.66rem] mt-2 text-text-muted transition-colors group-hover:text-paper/70">
                      {p.kicker}
                    </p>
                  </div>
                  <p className="col-span-12 md:col-span-5 md:col-start-6 text-text-muted transition-colors group-hover:text-paper/85">
                    {p.text}
                  </p>
                  <span className="col-span-12 md:col-span-2 md:text-right flex md:justify-end items-center gap-3">
                    {p.soon ? (
                      <ComingSoon>Date coming soon</ComingSoon>
                    ) : (
                      <span className="label text-brand-primary transition-colors group-hover:text-brass">
                        {p.status}
                      </span>
                    )}
                    <ArrowUpRight
                      size={20}
                      className="text-brand-primary transition-all group-hover:text-brass group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section className="border-b border-rule">
        <div className="container mx-auto px-5 md:px-8 py-20 md:py-28 text-center">
          <span className="label block mb-5 text-brass-deep">About</span>
          <h2
            data-reveal
            className="mx-auto max-w-3xl text-3xl md:text-5xl leading-[1.08] text-brand-primary mb-8"
          >
            Honoring the past.
            <span className="italic"> Building the next generation.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-text-muted leading-relaxed">
            {content.aboutAAAAS}
          </p>
          <Link
            href="/founders"
            className="mt-8 inline-flex items-center gap-2 font-ui font-semibold text-brand-primary underline underline-offset-[6px] decoration-brass hover:decoration-brand-primary"
          >
            Meet the founders <ArrowRight size={16} aria-hidden />
          </Link>

          <dl className="mt-16 mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-rule pt-10">
            {principles.map((p) => (
              <div key={p.title}>
                <dt className="text-2xl text-brand-primary mb-2">{p.title}</dt>
                <dd className="text-[0.98rem] text-text-muted leading-relaxed">
                  {p.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Portal */}
      <section id="portal" className="bg-surface-muted scroll-mt-20">
        <div className="container mx-auto px-5 md:px-8 py-20 md:py-24">
          <div className="text-center mb-14">
            <span className="label block mb-5 text-brass-deep">Member portal</span>
            <h2
              data-reveal
              className="text-3xl md:text-5xl leading-[1.08] text-brand-primary"
            >
              Sign in to the Academy.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t-[3px] border-double border-brand-primary text-center">
            {portalRoles.map((r, i) => (
              <Link
                key={r.title}
                href={r.href}
                className={`group py-9 px-6 border-b md:border-b-0 border-rule hover:bg-paper/60 transition-colors ${
                  i > 0 ? "md:border-l md:border-rule" : ""
                }`}
              >
                <h3 className="text-2xl mb-2 text-brand-primary">{r.title}</h3>
                <p className="text-text-muted mb-6 mx-auto max-w-xs">{r.text}</p>
                <span className="font-ui text-sm font-semibold text-brand-primary inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Continue <ArrowRight size={16} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

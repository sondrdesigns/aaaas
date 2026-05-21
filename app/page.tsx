"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import {
  ArrowRight,
  Award,
  Users,
  GraduationCap,
  Landmark,
  CalendarDays,
  Sparkles,
  ShieldCheck,
  UserCircle,
} from "lucide-react";
import { siteContent } from "@/lib/data";
import { getContent, type SiteContentState } from "@/lib/store";
import { useStore } from "@/lib/useStore";

const SEED: SiteContentState = {
  missionStatement: siteContent.missionStatement,
  aboutAAAAS: siteContent.aboutAAAAS,
  foundersIntro: siteContent.foundersIntro,
  founderBios: {},
};

const pillars = [
  {
    icon: Award,
    title: "Premier Honoring Society",
    text: "Celebrating top-tier achievement across the arts, sciences, humanities, business, and public service.",
  },
  {
    icon: Landmark,
    title: "Public Leadership Platform",
    text: "Elevating Asian American representation from high school classrooms to the halls of Congress.",
  },
  {
    icon: Users,
    title: "Cross-Generational Nexus",
    text: "Mentoring the next generation through direct access to established pioneers and leaders.",
  },
];

const portalRoles = [
  {
    icon: UserCircle,
    title: "Fellow Login",
    text: "For inducted Fellows — access programs, the member directory, and the messaging center.",
    href: "/login?role=fellow",
  },
  {
    icon: ShieldCheck,
    title: "Admin Login",
    text: "For Academy staff — post announcements, edit content, and onboard new Fellows.",
    href: "/login?role=admin",
  },
  {
    icon: Users,
    title: "Guest Access",
    text: "Explore the Academy, its Summit, Summer Academies, and the Congressional Fellows program.",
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
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-primary opacity-95" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-sm">
              <Sparkles size={14} className="text-brand-accent" />
              The Asian American Academy of Arts and Sciences
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
              Where Excellence Is Recognized.
              <span className="block text-brand-accent mt-2">
                Where Legacy Is Established.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-blue-50 mb-9 max-w-2xl leading-relaxed">
              AAAAS celebrates extraordinary Asian American achievement and
              builds a national pipeline of leadership — from high school
              students to the halls of Congress.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#portal">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto text-base"
                >
                  Enter the Login Portal
                </Button>
              </Link>
              <Link href="#mission">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm"
                >
                  Discover Our Mission
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="py-20 md:py-24 bg-white scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading subtitle="Our Mission" alignment="center">
            A National Leadership Nexus
          </SectionHeading>
          <p className="max-w-3xl mx-auto text-center text-lg md:text-xl text-text-muted leading-relaxed">
            {content.missionStatement}
          </p>
        </div>
      </section>

      {/* About AAAAS */}
      <section className="py-20 md:py-24 bg-surface-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeading subtitle="About AAAAS" alignment="left">
                Honoring the Past. Building the Future.
              </SectionHeading>
              <p className="text-lg text-text-muted leading-relaxed mb-6">
                {content.aboutAAAAS}
              </p>
              <Link href="/founders">
                <Button
                  variant="link"
                  className="px-0 flex items-center gap-2 text-base font-semibold"
                >
                  Meet our founders <ArrowRight size={18} />
                </Button>
              </Link>
            </div>
            <div className="grid gap-5">
              {pillars.map((p) => (
                <Card
                  key={p.title}
                  className="p-6 flex items-start gap-4 border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-surface-tint flex items-center justify-center text-brand-primary">
                    <p.icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-primary mb-1">
                      {p.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {p.text}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs overview */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading subtitle="What We Do" alignment="center">
            Programs of the Academy
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ProgramCard
              icon={GraduationCap}
              title="Summer Academies"
              text="Residential programs for high school students — entrepreneurship at Stanford and a forthcoming leadership and liberal arts program at Columbia."
              href="/summer-academy"
              cta="Explore the academies"
            />
            <ProgramCard
              icon={CalendarDays}
              title="Annual Summit"
              text="A national convening where each year's class of Fellows is formally inducted, alongside leadership dialogues and cross-generational connection."
              href="/summit"
              cta="About the Summit"
            />
            <div id="congressional-fellows" className="scroll-mt-24">
              <ProgramCard
                icon={Landmark}
                title="Congressional Fellows"
                text="A direct pipeline connecting rising Asian American leaders with established political leaders, strengthening representation in public service."
                href="/login"
                cta="Request information"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Login Portal */}
      <section
        id="portal"
        className="py-20 md:py-24 bg-brand-primary scroll-mt-24"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="inline-block mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">
              Member Portal
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Choose How You&apos;d Like to Sign In
            </h2>
            <p className="mt-3 text-blue-100 max-w-xl mx-auto">
              The AAAAS portal serves Fellows, Academy administrators, and
              guests exploring our community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {portalRoles.map((r) => (
              <Link key={r.title} href={r.href} className="group">
                <div className="h-full bg-white rounded-2xl p-7 transition-transform group-hover:-translate-y-1">
                  <div className="h-12 w-12 rounded-xl bg-surface-tint flex items-center justify-center text-brand-primary mb-5">
                    <r.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-brand-primary mb-2">
                    {r.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-4">
                    {r.text}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary">
                    Continue <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProgramCard({
  icon: Icon,
  title,
  text,
  href,
  cta,
}: {
  icon: typeof GraduationCap;
  title: string;
  text: string;
  href: string;
  cta: string;
}) {
  return (
    <Card className="p-7 border-slate-100 hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="h-12 w-12 rounded-xl bg-brand-primary flex items-center justify-center text-white mb-5">
        <Icon size={22} />
      </div>
      <h3 className="text-xl font-bold text-brand-primary mb-2">{title}</h3>
      <p className="text-sm text-text-muted leading-relaxed mb-5 flex-grow">
        {text}
      </p>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:gap-2.5 transition-all"
      >
        {cta} <ArrowRight size={16} />
      </Link>
    </Card>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, roleLabel } from "@/lib/auth";
import { Card } from "@/components/ui/Card";
import { Chat } from "@/components/portal/Chat";
import { MemberDirectory } from "@/components/portal/MemberDirectory";
import {
  LayoutGrid,
  Users,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Info,
  Building2,
  CalendarDays,
  GraduationCap,
  Landmark,
  Lock,
} from "lucide-react";

const infoItems = [
  {
    icon: Building2,
    title: "The AAAAS",
    text: "Learn about the Academy's mission, history, and how membership works.",
    href: "/",
  },
  {
    icon: CalendarDays,
    title: "Annual Summit",
    text: "The national convening and induction of each year's class of Fellows.",
    href: "/summit",
  },
  {
    icon: GraduationCap,
    title: "Summer Academy",
    text: "The Columbia program in leadership and the liberal arts, for high school students.",
    href: "/summer-academy",
  },
  {
    icon: Landmark,
    title: "Congressional Fellows",
    text: "The D.C. internship program for early-career leaders in public service.",
    href: "/congressional-fellows",
  },
];

const sitePages = [
  { href: "/", label: "Home & Mission" },
  { href: "/summer-academy", label: "Summer Academy" },
  { href: "/congressional-fellows", label: "Congressional Fellows" },
  { href: "/summit", label: "Annual Summit" },
  { href: "/news", label: "News & Announcements" },
  { href: "/fellows", label: "Inaugural Fellows" },
  { href: "/founders", label: "Our Founders" },
];

export default function PortalPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<"overview" | "directory" | "messages">(
    "overview"
  );

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login");
    else if (user.role === "admin") router.replace("/admin");
  }, [ready, user, router]);

  if (!ready || !user || user.role === "admin") {
    return (
      <div className="pt-24 pb-40 text-center text-text-muted">Loading…</div>
    );
  }

  const isFellow = user.role === "fellow";

  const tabs = [
    { id: "overview" as const, label: "Overview", icon: LayoutGrid },
    { id: "directory" as const, label: "Member Directory", icon: Users },
    { id: "messages" as const, label: "Messages", icon: MessageSquare },
  ];

  return (
    <div className="bg-surface-muted min-h-screen">
      {/* Header */}
      <section className="pt-14 md:pt-16 pb-10 bg-brand-primary">
        <div className="container mx-auto px-4 md:px-6">
          <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-widest text-[#D1A850]">
            {roleLabel[user.role]} Portal
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Welcome, {user.name}
          </h1>
          <p className="text-blue-100 mt-1 text-sm">
            Access AAAAS programs, the member directory, and Academy updates.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-[60px] z-30">
        <div className="container mx-auto px-4 md:px-6 flex gap-1 overflow-x-auto">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
                  active
                    ? "border-brand-primary text-brand-primary"
                    : "border-transparent text-text-muted hover:text-brand-primary"
                }`}
              >
                <t.icon size={16} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-10">
        {/* Overview */}
        {tab === "overview" && (
          <div className="space-y-10">
            <div>
              <h2 className="text-xl font-bold text-text-main mb-1">
                Get Information
              </h2>
              <p className="text-sm text-text-muted mb-5">
                Request details about the Academy and its programs — our team
                will follow up at {user.email}.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {infoItems.map((item) => (
                  <InfoCard key={item.title} {...item} email={user.email} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-text-main mb-4">
                Explore the Website
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {sitePages.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="flex items-center justify-between gap-2 p-4 bg-white border border-slate-200 rounded-lg text-sm font-medium text-text-main hover:border-brand-primary hover:text-brand-primary transition-colors"
                  >
                    {p.label}
                    <ArrowRight size={15} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Directory */}
        {tab === "directory" && (
          <Card className="p-6 border-slate-200">
            <h2 className="text-xl font-bold text-text-main mb-1">
              Member Directory
            </h2>
            <p className="text-sm text-text-muted mb-5">
              Fellows, alumni of the Summer Academies and Congressional Fellows
              program, and the Academy&apos;s key supporters.
            </p>
            <MemberDirectory />
          </Card>
        )}

        {/* Messages */}
        {tab === "messages" && (
          <Card className="p-6 border-slate-200">
            <h2 className="text-xl font-bold text-text-main mb-1">
              Messaging Center
            </h2>
            <p className="text-sm text-text-muted mb-5">
              Direct and group messaging between onboarded members of the
              Academy.
            </p>
            {isFellow ? (
              <Chat user={user} />
            ) : (
              <div className="flex flex-col items-center text-center py-12 text-text-muted">
                <Lock size={28} className="mb-3 text-slate-400" />
                <p className="font-semibold text-text-main">
                  Messaging is for onboarded Fellows
                </p>
                <p className="text-sm mt-1 max-w-sm">
                  Guest accounts can browse the Academy and the member
                  directory. Sign in as a Fellow to access the messaging
                  center.
                </p>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  text,
  href,
  email,
}: {
  icon: typeof Building2;
  title: string;
  text: string;
  href: string | null;
  email: string;
}) {
  const [requested, setRequested] = useState(false);

  return (
    <Card className="p-6 border-slate-200 flex flex-col">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-lg bg-surface-tint flex items-center justify-center text-brand-primary flex-shrink-0">
          <Icon size={20} />
        </div>
        <h3 className="font-bold text-text-main">{title}</h3>
      </div>
      <p className="text-sm text-text-muted leading-relaxed mb-5 flex-grow">
        {text}
      </p>
      {requested ? (
        <p className="flex items-center gap-2 text-sm font-semibold text-green-700 bg-green-50 border border-green-100 rounded-lg px-3 py-2">
          <CheckCircle2 size={16} />
          Request received — we&apos;ll be in touch.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setRequested(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 py-2 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
          >
            <Info size={15} />
            Get Information
          </button>
          {href && (
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-text-main hover:border-brand-primary hover:text-brand-primary transition-colors"
            >
              View page
            </Link>
          )}
        </div>
      )}
    </Card>
  );
}

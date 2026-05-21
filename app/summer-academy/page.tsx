import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { summerPrograms } from "@/lib/data";
import { CheckCircle2, GraduationCap, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Summer Academy | AAAAS",
  description:
    "AAAAS Summer Academies for high school students — entrepreneurship at Stanford and leadership and liberal arts at Columbia.",
};

export default function SummerAcademyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="For High School Students"
        title="The AAAAS Summer Academy"
        subtitle="Immersive residential programs that prepare high-achieving high school students to lead — in partnership with the nation's leading universities."
      />

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <p className="text-lg text-text-muted leading-relaxed">
            The Summer Academy is the Academy&apos;s feeder program for the next
            generation of Asian American leaders. Combining rigorous academic
            exploration with leadership development and mentorship from
            distinguished Fellows, the Academy equips students with the tools
            to shape ideas and strengthen institutions.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="pb-16 md:pb-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {summerPrograms.map((program) => (
              <Card
                key={program.title}
                className="p-8 border-slate-100 hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-brand-primary flex items-center justify-center text-white">
                    <GraduationCap size={22} />
                  </div>
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                      program.status === "Open"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {program.status === "Open"
                      ? "Applications Open"
                      : "Coming Soon"}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-brand-primary leading-tight mb-1">
                  {program.title}
                </h2>
                <p className="text-sm font-medium text-text-muted mb-4">
                  In partnership with {program.partner} · {program.audience}
                </p>
                <p className="text-text-muted leading-relaxed mb-5">
                  {program.description}
                </p>
                <div className="space-y-2 mb-6">
                  {program.focus.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-sm text-text-main"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-brand-primary flex-shrink-0"
                      />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="mt-auto pt-2">
                  <Link href="/login">
                    <Button
                      variant={program.status === "Open" ? "default" : "outline"}
                      className="w-full"
                    >
                      {program.status === "Open"
                        ? "Request Application Information"
                        : "Join the Interest List"}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What students gain */}
      <section className="py-16 bg-surface-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 mb-8">
            <Sparkles size={20} className="text-brand-accent" />
            <h2 className="text-2xl font-bold text-brand-primary">
              What Students Gain
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Leadership Development",
                text: "Hands-on training in leadership, communication, and civic responsibility.",
              },
              {
                title: "Direct Mentorship",
                text: "Guidance from AAAAS Fellows — accomplished scholars, founders, and public servants.",
              },
              {
                title: "A Lasting Network",
                text: "Membership in the alumni community of the Summer Academies and the wider Academy.",
              },
            ].map((item) => (
              <Card key={item.title} className="p-6 border-slate-100">
                <h3 className="font-bold text-text-main mb-2">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.text}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

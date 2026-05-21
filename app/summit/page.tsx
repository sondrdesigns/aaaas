import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { summit } from "@/lib/data";
import { Award, MapPin, CalendarDays } from "lucide-react";

export const metadata: Metadata = {
  title: "Annual Summit | AAAAS",
  description:
    "The AAAAS Annual Summit — the national convening where each year's class of Fellows is formally inducted.",
};

export default function SummitPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Annual Summit"
        title="Induction of the Fellows"
        subtitle={summit.summary}
      />

      {/* Summit facts */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card className="p-6 border-slate-100 flex items-start gap-4">
              <CalendarDays size={24} className="text-brand-primary mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Edition
                </p>
                <p className="font-bold text-text-main">{summit.edition}</p>
              </div>
            </Card>
            <Card className="p-6 border-slate-100 flex items-start gap-4">
              <MapPin size={24} className="text-brand-primary mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Location
                </p>
                <p className="font-bold text-text-main">{summit.location}</p>
              </div>
            </Card>
            <Card className="p-6 border-slate-100 flex items-start gap-4">
              <Award size={24} className="text-brand-primary mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Centerpiece
                </p>
                <p className="font-bold text-text-main">Induction of Fellows</p>
              </div>
            </Card>
          </div>

          {/* Highlights */}
          <h2 className="text-2xl font-bold text-brand-primary mb-8">
            What Happens at the Summit
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {summit.highlights.map((h, i) => (
              <Card key={h.title} className="p-7 border-slate-100">
                <div className="h-10 w-10 rounded-lg bg-brand-primary text-white flex items-center justify-center font-bold mb-4">
                  {i + 1}
                </div>
                <h3 className="font-bold text-text-main mb-2">{h.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {h.detail}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Induction explainer */}
      <section className="py-16 md:py-20 bg-surface-muted">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl font-bold text-brand-primary mb-4">
            The Induction Ceremony
          </h2>
          <p className="text-lg text-text-muted leading-relaxed mb-4">
            The induction of Fellows is the defining moment of the Annual
            Summit. Each incoming Fellow is formally welcomed into the Academy
            in recognition of extraordinary achievement and a commitment to
            shaping the future of the United States.
          </p>
          <p className="text-lg text-text-muted leading-relaxed mb-8">
            The ceremony brings together the new class of Fellows alongside
            existing Fellows, Summer Academy and Congressional Fellows alumni,
            and the Academy&apos;s key supporters — a true cross-generational
            gathering of leadership.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/fellows">
              <Button className="w-full sm:w-auto">
                See the Inaugural Fellows
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="w-full sm:w-auto">
                Request Summit Information
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { cofounders, advisors, siteContent } from "@/lib/data";
import { getContent } from "@/lib/store";
import { useStore } from "@/lib/useStore";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function FoundersPage() {
  const v = useStore();
  const [intro, setIntro] = useState(siteContent.foundersIntro);
  const [bios, setBios] = useState<Record<string, string>>(
    Object.fromEntries(cofounders.map((c) => [c.name, c.description]))
  );

  useEffect(() => {
    const content = getContent();
    setIntro(content.foundersIntro);
    setBios(content.founderBios);
  }, [v]);

  return (
    <div>
      <PageHeader
        eyebrow="Who We Are"
        title="Our Founders & Advisors"
        subtitle="The leaders who established the Academy and set its standards, governance, and mission."
      />

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <p className="text-lg md:text-xl text-text-muted leading-relaxed">
            {intro}
          </p>
        </div>
      </section>

      {/* Co-founders */}
      <section className="pb-16 md:pb-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-brand-primary mb-8">
            Co-Founders
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cofounders.map((person) => (
              <Card
                key={person.name}
                className="p-6 border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-14 w-14 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold">
                    {initials(person.name)}
                  </div>
                  <div>
                    <h3 className="font-bold text-text-main leading-tight">
                      {person.name}
                    </h3>
                    <p className="text-sm text-brand-primary font-medium">
                      {person.role}
                    </p>
                    <p className="text-xs text-text-muted">
                      {person.affiliation}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  {bios[person.name] ?? person.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advisors */}
      <section className="py-16 md:py-20 bg-surface-muted">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-brand-primary mb-8">
            Advisory Council
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {advisors.map((person) => (
              <Card key={person.name} className="p-6 border-slate-100">
                <h3 className="font-bold text-text-main mb-1">
                  {person.name}
                </h3>
                <p className="text-sm text-brand-primary font-medium mb-3">
                  {person.role} · {person.affiliation}
                </p>
                <p className="text-sm text-text-muted leading-relaxed">
                  {person.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

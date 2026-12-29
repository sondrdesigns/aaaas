"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Pending } from "@/components/ui/ComingSoon";
import { cofounders, siteContent } from "@/lib/data";
import { getContent } from "@/lib/store";
import { useStore } from "@/lib/useStore";

function initials(name: string) {
  return name
    .replace(/\b(Dr|Hon)\.?\s/g, "")
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function FoundersPage() {
  const v = useStore();
  const [intro, setIntro] = useState(siteContent.foundersIntro);
  const [bios, setBios] = useState<Record<string, string>>({});

  useEffect(() => {
    const content = getContent();
    setIntro(content.foundersIntro);
    setBios(content.founderBios);
  }, [v]);

  return (
    <div>
      <PageHeader
        eyebrow="Who we are"
        title="The Founders"
        subtitle="The leaders who established the Academy and set its standards, governance, and mission."
      />

      <section className="border-b border-rule">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-20 text-center">
          <span className="label block mb-5 text-brass-deep">Introduction</span>
          <p className="mx-auto max-w-3xl text-xl md:text-2xl leading-[1.5] text-brand-primary">
            {intro}
          </p>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-5 md:px-8 py-6 md:py-10">
          <ul className="mx-auto max-w-3xl">
            {cofounders.map((p) => {
              const bio = (bios[p.name] ?? p.description)?.trim();
              return (
                <li
                  key={p.name}
                  className="py-14 md:py-16 border-b border-rule last:border-b-0 text-center"
                >
                  <div className="mx-auto mb-7 w-40 md:w-48 aspect-[4/5] rounded-t-full border border-rule bg-surface-muted flex items-end justify-center overflow-hidden">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span
                        className="text-5xl italic text-brand-primary/60 pb-6"
                        aria-hidden
                      >
                        {initials(p.name)}
                      </span>
                    )}
                  </div>
                  <p className="label !text-[0.68rem] text-brass-deep">
                    {p.role}
                  </p>
                  <h2 className="mt-2 text-3xl md:text-4xl text-brand-primary leading-tight">
                    {p.name}
                    {p.credentials && (
                      <span className="text-text-muted text-2xl">
                        , {p.credentials}
                      </span>
                    )}
                  </h2>
                  <p className="mt-1 mb-5 italic text-text-muted">
                    {p.affiliation}
                  </p>
                  <p className="mx-auto max-w-2xl text-text-muted leading-relaxed text-balance">
                    {bio ? bio : <Pending>Biography coming soon</Pending>}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}

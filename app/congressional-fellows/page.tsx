import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { FactSheet } from "@/components/ui/FactSheet";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { congressionalFellows as program } from "@/lib/data";

export const metadata: Metadata = {
  title: "Congressional Fellows: D.C. Internship",
  description:
    "The AAAAS Congressional Fellows D.C. internship program for early-career Asian American leaders.",
};

export default function CongressionalFellowsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="For early-career leaders in Washington, D.C."
        title="Congressional Fellows"
        subtitle="A D.C. internship program that puts rising Asian American leaders next to established political leaders."
      />

      <section className="border-b border-rule">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-24 text-center">
          <span className="label block mb-6 text-brass-deep">{program.audience}</span>
          <h2
            data-reveal
            className="mx-auto max-w-4xl text-3xl md:text-5xl leading-[1.08] text-brand-primary mb-6"
          >
            {program.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-text-muted leading-relaxed mb-12">
            {program.description}
          </p>

          <h3 className="label text-brass-deep mb-4">What Fellows gain</h3>
          <ul className="mx-auto max-w-xl mb-12 border-t border-rule">
            {program.outcomes.map((o) => (
              <li
                key={o}
                className="py-3.5 border-b border-rule text-xl text-brand-primary"
              >
                {o}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-4 font-ui">
            <span className="inline-flex items-center h-12 px-7 border border-dashed border-brand-primary/50 text-text-muted font-semibold">
              Applications
            </span>
            <ComingSoon />
            <Link
              href="/login"
              className="font-semibold text-brand-primary underline underline-offset-[6px] decoration-brass hover:decoration-brand-primary"
            >
              Request information
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-20">
          <div className="mx-auto max-w-xl">
            <h2 className="label text-brass-deep mb-4 text-center">Program details</h2>
            <FactSheet items={program.details} />
          </div>
        </div>
      </section>
    </div>
  );
}

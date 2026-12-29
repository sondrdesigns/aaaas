import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FactSheet } from "@/components/ui/FactSheet";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { columbiaProgramUrl, summerPrograms } from "@/lib/data";

export const metadata: Metadata = {
  title: "Summer Academy",
  description:
    "The AAAAS Summer Academy: the Columbia High School Program for Leadership & Liberal Arts, for high school students.",
};

const gains = [
  {
    title: "Leadership",
    text: "Hands-on training in leadership, communication, and civic responsibility.",
  },
  {
    title: "Mentorship",
    text: "Guidance from AAAAS Fellows: scholars, founders, and public servants.",
  },
  {
    title: "Community",
    text: "Membership in the alumni network of the Summer Academy and the wider Academy.",
  },
];

export default function SummerAcademyPage() {
  const program = summerPrograms[0];

  return (
    <div>
      <PageHeader
        eyebrow="For high school students"
        title="The Summer Academy"
        subtitle="A summer program that prepares high-achieving students to lead, run in partnership with Columbia University."
      />

      <section className="border-b border-rule">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-24 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <span className="label text-brass-deep">With {program.partner}</span>
            <span className="label border border-brand-primary text-brand-primary px-2 py-[3px] !text-[0.64rem] leading-none">
              Approved
            </span>
          </div>
          <h2
            data-reveal
            className="mx-auto max-w-4xl text-3xl md:text-5xl leading-[1.08] text-brand-primary mb-6"
          >
            {program.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-text-muted leading-relaxed mb-8">
            {program.description}
          </p>
          <ul className="mb-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-brand-primary italic">
            {program.focus.map((f) => (
              <li key={f} className="border-b border-brass/60 pb-0.5">
                {f}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-4 font-ui">
            {columbiaProgramUrl ? (
              <a
                href={columbiaProgramUrl}
                {...(columbiaProgramUrl !== "#" && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="inline-flex items-center gap-2 bg-brand-primary text-paper px-7 h-12 font-semibold hover:bg-brand-dark transition-colors"
              >
                Visit the Columbia program page <ArrowUpRight size={16} aria-hidden />
              </a>
            ) : (
              <>
                <span className="inline-flex items-center h-12 px-7 border border-dashed border-brand-primary/50 text-text-muted font-semibold">
                  Columbia program page
                </span>
                <ComingSoon />
              </>
            )}
            <Link
              href="/login"
              className="font-semibold text-brand-primary underline underline-offset-[6px] decoration-brass hover:decoration-brand-primary"
            >
              Request information
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-rule bg-surface-muted">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-20">
          <div className="mx-auto max-w-xl">
            <h2 className="label text-brass-deep mb-4 text-center">Program details</h2>
            <FactSheet items={program.details} />
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-20 text-center">
          <span className="label block mb-10 text-brass-deep">What students gain</span>
          <dl className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-brand-primary pt-10">
            {gains.map((g) => (
              <div key={g.title}>
                <dt className="text-2xl text-brand-primary mb-2">{g.title}</dt>
                <dd className="text-text-muted">{g.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

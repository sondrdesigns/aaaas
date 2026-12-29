import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { FactSheet } from "@/components/ui/FactSheet";
import { summit } from "@/lib/data";

export const metadata: Metadata = {
  title: "Annual Summit",
  description:
    "The AAAAS Annual Summit, the national convening where each class of Fellows is formally inducted.",
};

export default function SummitPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Annual Summit"
        title="Induction of the Fellows"
        subtitle="A national convening of Fellows, alumni, and supporters."
      />

      <section className="border-b border-rule">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-24">
          <p className="mx-auto max-w-3xl text-center text-xl md:text-[1.7rem] leading-[1.5] text-brand-primary mb-16">
            {summit.summary}
          </p>

          <div className="text-center">
            <span className="label block mb-8 text-brass-deep">What happens</span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mx-auto max-w-5xl border-t-[3px] border-double border-brand-primary pt-10 text-center">
            {summit.highlights.map((h, i) => (
              <li key={h.title}>
                <span className="block text-3xl italic text-brass-deep mb-3">
                  {["I", "II", "III"][i]}
                </span>
                <h2 className="text-2xl text-brand-primary mb-2">{h.title}</h2>
                <p className="text-text-muted">{h.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface-muted border-b border-rule">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-20">
          <div className="mx-auto max-w-xl">
            <h2 className="label text-brass-deep mb-4 text-center">At a glance</h2>
            <FactSheet
              items={[
                { label: "Edition", value: summit.edition },
                { label: "Location", value: summit.location },
                { label: "Date", value: summit.date || undefined },
                { label: "Registration" },
              ]}
            />
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-24 text-center">
          <span className="label block mb-5 text-brass-deep">The ceremony</span>
          <div className="mx-auto max-w-2xl">
            <p className="text-lg text-text-muted leading-relaxed mb-4 text-balance">
              The induction is the defining moment of the Summit. Each incoming
              Fellow is formally welcomed into the Academy in recognition of
              extraordinary achievement and a commitment to shaping the future
              of the United States.
            </p>
            <p className="text-lg text-text-muted leading-relaxed mb-8 text-balance">
              The ceremony brings the new class together with existing Fellows,
              Summer Academy and Congressional Fellows alumni, and the
              Academy&apos;s supporters.
            </p>
            <Link
              href="/fellows"
              className="inline-block py-2 font-ui font-semibold text-brand-primary underline underline-offset-[6px] decoration-brass hover:decoration-brand-primary"
            >
              About the Fellows
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

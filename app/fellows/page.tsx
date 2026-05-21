import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { inauguralFellows } from "@/lib/data";

export const metadata: Metadata = {
  title: "Inaugural Fellows | AAAAS",
  description:
    "The inaugural class of Fellows of the Asian American Academy of Arts and Sciences.",
};

const disciplines = ["Arts", "Sciences", "Humanities", "Business", "Public Service"];

export default function FellowsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Academy"
        title="Inaugural Class of Fellows"
        subtitle="Distinguished Asian American leaders recognized for extraordinary achievement across the arts, sciences, humanities, business, and public service."
      />

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10 max-w-3xl">
            <p className="text-lg text-text-muted leading-relaxed">
              The inaugural class of Fellows will be formally inducted at the
              AAAAS Annual Summit in Washington, D.C. Each Fellow exemplifies
              the excellence and commitment to public impact that the Academy
              was founded to honor.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inauguralFellows.map((fellow) => (
              <Card
                key={fellow.name}
                className="p-6 border-slate-100 hover:shadow-md transition-shadow"
              >
                <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-wider text-brand-primary bg-surface-tint px-2.5 py-1 rounded-full">
                  {fellow.discipline}
                </span>
                <h3 className="text-lg font-bold text-text-main leading-tight">
                  {fellow.name}
                </h3>
                <p className="text-sm text-text-muted mt-1">{fellow.title}</p>
                <p className="text-xs text-text-muted mt-3 pt-3 border-t border-slate-100">
                  Fellow, Class of {fellow.year}
                </p>
              </Card>
            ))}
          </div>

          <p className="mt-10 text-sm text-text-muted italic">
            Roster shown is a representative sample. The full inaugural class is
            announced ahead of the Annual Summit.
          </p>
        </div>
      </section>

      {/* Disciplines */}
      <section className="py-14 bg-surface-muted">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-xl font-bold text-brand-primary mb-6">
            Fellows Are Honored Across Five Domains
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {disciplines.map((d) => (
              <span
                key={d}
                className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-text-main"
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

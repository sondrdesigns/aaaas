import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Fellows",
  description:
    "Fellows of the Asian American Academy of Arts and Sciences, honored across five domains.",
};

const disciplines = [
  { name: "Arts", note: "Music, film, literature, and the visual arts." },
  { name: "Sciences", note: "Medicine, engineering, and the natural sciences." },
  { name: "Humanities", note: "History, philosophy, and the study of culture." },
  { name: "Business", note: "Founders and leaders who build institutions." },
  { name: "Public Service", note: "Law, government, and civic leadership." },
];

export default function FellowsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The Academy"
        title="Fellows"
        subtitle="Distinguished Asian American leaders recognized for extraordinary achievement."
      />

      <section className="border-b border-rule">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-24 text-center">
          <span className="label block mb-5 text-brass-deep">Inaugural class</span>
          <p className="mx-auto max-w-3xl text-xl md:text-2xl leading-[1.5] text-brand-primary mb-10">
            Fellows are prominent scholars, artists, public servants, and
            innovators, honored for extraordinary achievement and a commitment
            to shaping the future of the United States.
          </p>
          <div className="mx-auto max-w-2xl border border-dashed border-brand-primary/40 p-8 md:p-10">
            <h2 className="text-2xl text-brand-primary mb-2">
              The inaugural class
            </h2>
            <p className="text-text-muted mb-5">
              The roster will be announced ahead of the Annual Summit, where the
              class is formally inducted.
            </p>
            <ComingSoon />
          </div>
        </div>
      </section>

      <section className="bg-surface-muted">
        <div className="container mx-auto px-5 md:px-8 py-16 md:py-20 text-center">
          <span className="label block mb-5 text-brass-deep">Five domains</span>
          <h2 className="text-3xl md:text-4xl text-brand-primary mb-10">
            Honored across the Academy.
          </h2>
          <ul className="mx-auto max-w-3xl border-t-[3px] border-double border-brand-primary">
            {disciplines.map((d) => (
              <li key={d.name} className="py-6 border-b border-rule">
                <h3 className="text-2xl text-brand-primary">{d.name}</h3>
                <p className="text-text-muted mt-1">{d.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

import { PageHeader } from "@/components/ui/PageHeader";

export interface LegalSection {
  heading: string;
  body: (string | string[])[];
}

/** Plain, readable long-form page used for legal and policy text. */
export function LegalPage({
  eyebrow = "Legal",
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow?: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div>
      <PageHeader eyebrow={eyebrow} title={title} subtitle={`Last updated ${updated}`} />
      <section>
        <div className="container mx-auto px-5 md:px-8 py-14 md:py-20">
          <article className="mx-auto max-w-2xl text-text-main">
            <p className="text-xl leading-relaxed text-brand-primary text-center mb-14 text-balance">
              {intro}
            </p>
            {sections.map((s, i) => (
              <section
                key={s.heading}
                id={`s${i + 1}`}
                className="mb-12 scroll-mt-24"
              >
                <h2 className="text-2xl md:text-3xl text-brand-primary mb-4 text-center">
                  {s.heading}
                </h2>
                {s.body.map((b, j) =>
                  Array.isArray(b) ? (
                    <ul
                      key={j}
                      className="list-disc pl-6 mb-4 space-y-1.5 text-text-muted marker:text-brass-deep"
                    >
                      {b.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j} className="mb-4 text-text-muted leading-relaxed">
                      {b}
                    </p>
                  )
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}

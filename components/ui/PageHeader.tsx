export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="border-b border-rule bg-paper paper-grain">
      <div className="container mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-12 md:pb-16 text-center">
        <span className="label block mb-5 text-brass-deep">{eyebrow}</span>
        <h1 className="rise mx-auto max-w-4xl text-4xl md:text-6xl leading-[1.04] text-brand-primary">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-[1.1rem] md:text-xl text-text-muted leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

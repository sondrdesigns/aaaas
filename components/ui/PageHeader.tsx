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
    <section className="relative pt-32 md:pt-40 pb-14 md:pb-16 bg-brand-primary overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary to-brand-secondary opacity-90" />
      <div className="container mx-auto px-4 md:px-6 relative">
        <span className="inline-block mb-3 text-sm font-semibold uppercase tracking-widest text-brand-accent">
          {eyebrow}
        </span>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-blue-50 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] uppercase text-champagne-dark ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-px w-6 bg-champagne" aria-hidden="true" />
        <span>{eyebrow}</span>
        <span className="h-px w-6 bg-champagne" aria-hidden="true" />
      </div>

      <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-cocoa sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-cocoa-muted sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

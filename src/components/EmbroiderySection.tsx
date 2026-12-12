import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { EMBROIDERY_SHOWCASE, createWhatsAppUrl } from '../data/boutiqueData';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

const CRAFTSMANSHIP_PILLARS = [
  'Computer embroidery designs',
  'Blouse embroidery',
  'Bridal embroidery',
  'Customized embroidery patterns',
  'Detailed finishing and craftsmanship',
];

export function EmbroiderySection() {
  const [selectedId, setSelectedId] = useState(EMBROIDERY_SHOWCASE[0].id);
  const activeShowcase =
    EMBROIDERY_SHOWCASE.find((item) => item.id === selectedId) ?? EMBROIDERY_SHOWCASE[0];

  return (
    <section
      id="embroidery-works"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="bg-zari-pattern pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Computer Embroidery Works"
          title="Artistry That Makes Every Outfit Special"
          subtitle="From intricate bridal motifs to crisp everyday saree blouses, every stitch is engineered for clean drape, rich metallic sheen, and enduring comfort."
        />

        {/* Core 5 Embroidery Capabilities Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {CRAFTSMANSHIP_PILLARS.map((pillar) => (
            <span
              key={pillar}
              className="inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-ivory px-4 py-2 text-xs font-medium text-cocoa shadow-2xs sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
              <span>{pillar}</span>
            </span>
          ))}
        </div>

        {/* Interactive Showcase Grid */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Close-Up Visual */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border border-champagne/35 bg-ivory-warm p-3 shadow-lg">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <img
                  src={activeShowcase.image}
                  alt={activeShowcase.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa/55 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-champagne/30 bg-ivory/95 p-4 shadow-md backdrop-blur-xs sm:p-5">
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne-dark">
                    {activeShowcase.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-cocoa sm:text-2xl">
                    {activeShowcase.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cocoa-muted">
                    {activeShowcase.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {activeShowcase.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-cocoa"
                      >
                        <Check className="h-3.5 w-3.5 text-champagne-dark" />
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Selectable Embroidery Disciplines */}
          <div className="space-y-3.5 lg:col-span-5">
            {EMBROIDERY_SHOWCASE.map((item, idx) => {
              const isSelected = item.id === activeShowcase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    isSelected
                      ? 'border-champagne bg-blush-50 shadow-sm'
                      : 'border-champagne/25 bg-ivory/60 hover:border-champagne/60 hover:bg-ivory'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne-dark">
                        0{idx + 1} • Craft Focus
                      </span>
                      <h4 className="mt-1 font-serif text-xl font-semibold text-cocoa">
                        {item.title}
                      </h4>
                    </div>
                    <span
                      className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full transition ${
                        isSelected ? 'bg-champagne-dark ring-4 ring-blush' : 'bg-champagne/40'
                      }`}
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                    {item.description}
                  </p>
                </button>
              );
            })}

            <div className="pt-2">
              <a
                href={createWhatsAppUrl(
                  'Hello Rupa Collections, I would like to enquire about custom computer embroidery and blouse embroidery designs.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cocoa px-6 py-3.5 text-sm font-semibold text-ivory shadow-sm transition hover:bg-cocoa-muted"
              >
                <WhatsAppIcon className="h-4 w-4 text-champagne-light" />
                <span>Enquire About Custom Embroidery</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

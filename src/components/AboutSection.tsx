import { CheckCircle2, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/boutiqueData';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutSection() {
  const highlights = [
    'Curated bridal, festive & everyday women’s ethnic wear',
    'In-house multi-needle computer embroidery & custom blouse artistry',
    'Saree-matched thread palettes, neat lining & bespoke finishing',
    'Warm, personal design consultation in the heart of Anakapalli',
  ];

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Layered Boutique Photography */}
        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-12 items-end gap-4">
            <div className="col-span-7 overflow-hidden rounded-3xl border border-champagne/30 bg-ivory p-2 shadow-lg">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                <img
                  src="images/designer-blouse.jpg"
                  alt="Soft blush pink silk designer blouse with champagne gold embroidery at Rupa Collections"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </div>

            <div className="col-span-5 space-y-4">
              <div className="overflow-hidden rounded-3xl border border-champagne/30 bg-ivory p-2 shadow-md">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                  <img
                    src="images/bridal-blouse.jpg"
                    alt="Intricate rose-blush bridal blouse embroidery crafted at Rupa Collections"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-champagne/35 bg-blush-50 p-4 text-center shadow-xs">
                <p className="font-serif text-2xl font-semibold text-cocoa">
                  {BUSINESS_INFO.googleRating}
                </p>
                <p className="mt-0.5 text-xs font-medium tracking-wide uppercase text-champagne-dark">
                  {BUSINESS_INFO.googleReviewCount} Google Reviews
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Welcome Story */}
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Welcome to Our Boutique"
            title="Where Timeless Indian Grace Meets Precision Embroidery"
            align="left"
          />

          <div className="mt-6 space-y-4 text-base leading-relaxed text-cocoa-muted">
            <p>
              Welcome to <strong className="font-semibold text-cocoa">{BUSINESS_INFO.fullTitle}</strong>,
              a cherished destination for women&apos;s ethnic fashion and bespoke embroidery in{' '}
              <span className="font-medium text-cocoa">Anakapalli, Andhra Pradesh</span>.
            </p>
            <p>
              Whether you are preparing for your wedding trousseau, selecting a custom designer
              blouse for a cherished silk saree, or exploring festive traditional and party wear,
              our studio blends rich Indian artistry with modern computer embroidery precision.
            </p>
          </div>

          <ul className="mt-6 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-cocoa sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-cocoa px-6 py-3 text-sm font-semibold text-ivory shadow-sm transition hover:bg-cocoa-muted"
            >
              <WhatsAppIcon className="h-4 w-4 text-champagne-light" />
              <span>Chat With Our Boutique</span>
            </a>

            <a
              href="#collections"
              className="inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-ivory px-6 py-3 text-sm font-semibold text-cocoa transition hover:bg-blush-50"
            >
              <Sparkles className="h-4 w-4 text-champagne-dark" />
              <span>Browse Collections</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

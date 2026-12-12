import { ArrowRight, MapPin, Sparkles, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/boutiqueData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-silk-gradient"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Editorial Copy */}
        <div className="relative z-10 lg:col-span-6">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-cocoa shadow-xs backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
            <span>{BUSINESS_INFO.brandName} • Anakapalli</span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-6 font-serif text-4xl font-semibold tracking-tight text-cocoa sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Elegance in Every Stitch
          </h1>

          <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base leading-relaxed text-cocoa-muted sm:text-lg lg:text-xl">
            Discover Beautiful Collections &amp; Exquisite Computer Embroidery Designs.
          </p>

          <p className="animate-fade-up-delay-2 mt-3 max-w-lg text-sm leading-relaxed text-cocoa-soft sm:text-base">
            Curated designer blouses, bridal Maggam artistry, festive sarees, and precision
            customized embroidery crafted with warmth in Anakapalli, Andhra Pradesh.
          </p>

          {/* Primary Actions */}
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#collections"
              className="inline-flex items-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-md transition hover:-translate-y-0.5 hover:bg-cocoa-muted focus:ring-2 focus:ring-champagne focus:outline-none"
            >
              <span>Explore Collections</span>
              <ArrowRight className="h-4 w-4 text-champagne-light" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-champagne/60 bg-white/90 px-7 py-3.5 text-sm font-semibold tracking-wide text-cocoa shadow-xs transition hover:-translate-y-0.5 hover:border-champagne hover:bg-blush-50 focus:ring-2 focus:ring-champagne focus:outline-none"
            >
              <span>Contact Us</span>
            </a>
          </div>

          {/* Trust & Location Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-champagne/25 pt-6">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-0.5 text-champagne-dark" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-champagne text-champagne" />
                ))}
              </div>
              <div className="text-sm">
                <span className="font-semibold text-cocoa">{BUSINESS_INFO.googleRating}</span>{' '}
                <span className="text-cocoa-soft">({BUSINESS_INFO.googleReviewCount} Google reviews)</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-cocoa-muted">
              <MapPin className="h-4 w-4 shrink-0 text-champagne-dark" />
              <span>Karri Vari Veedhi, Anakapalli</span>
            </div>
          </div>
        </div>

        {/* Right Hero Photography */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-champagne/35 bg-ivory-warm p-2.5 shadow-xl sm:p-3.5">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[1.5rem] sm:aspect-[16/10] lg:aspect-[5/4]">
              <img
                src="images/hero-boutique.jpg"
                alt="Graceful Indian ethnic silk saree and champagne gold embroidered blouse at Rupa Collections"
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa/35 via-transparent to-transparent" />
            </div>

            {/* Editorial Floating Badge */}
            <div className="animate-gentle-float mt-3 flex items-center justify-between gap-4 rounded-2xl border border-champagne/30 bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm sm:absolute sm:bottom-7 sm:left-7 sm:right-7 sm:mt-0">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne-dark">
                  Bespoke Craftsmanship
                </p>
                <p className="font-serif text-lg font-semibold text-cocoa">
                  Bridal Blouses, Maggam &amp; Computer Embroidery
                </p>
              </div>
              <a
                href="#embroidery-works"
                className="shrink-0 rounded-full bg-blush/60 px-4 py-1.5 text-xs font-semibold text-cocoa transition hover:bg-blush"
              >
                View Studio
              </a>
            </div>
          </div>

          {/* Decorative Blush Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 -z-10 h-64 w-64 rounded-full bg-blush/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-56 w-56 rounded-full bg-champagne/20 blur-3xl"
          />
        </div>
      </div>
    </section>
  );
}

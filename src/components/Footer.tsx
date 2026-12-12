import { Globe, Instagram, MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  COLLECTION_CATEGORIES,
  NAV_LINKS,
  createWhatsAppUrl,
} from '../data/boutiqueData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-champagne/25 bg-cocoa text-ivory/90">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/60 bg-cocoa-muted font-serif text-lg font-semibold text-champagne-light">
                RC
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-wide text-white">
                  {BUSINESS_INFO.brandName}
                </p>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-champagne-light">
                  Computer Embroidery Works
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              {BUSINESS_INFO.category}. Offering curated designer blouses, bridal Maggam work,
              traditional ethnic wear, and precision computer embroidery in Anakapalli.
            </p>

            {/* Social & Direct Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 bg-white/5 text-champagne-light transition hover:bg-champagne hover:text-cocoa"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile placeholder for Rupa Collections"
                title={`Instagram (${BUSINESS_INFO.instagramHandle})`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 bg-white/5 text-champagne-light transition hover:bg-champagne hover:text-cocoa"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit rupacollections.in"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 bg-white/5 text-champagne-light transition hover:bg-champagne hover:text-cocoa"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-champagne-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white">Our Collections</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {COLLECTION_CATEGORIES.filter((c) => c !== 'All').map((category) => (
                <li key={category}>
                  <a href="#collections" className="transition hover:text-champagne-light">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white">Boutique Address</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-champagne-light" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="transition hover:text-champagne-light"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-champagne-light" />
                <a
                  href={BUSINESS_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-champagne-light"
                >
                  {BUSINESS_INFO.websiteDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-champagne-light" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-champagne-light"
                >
                  {BUSINESS_INFO.instagramHandle} (Instagram)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-xs text-ivory/65 sm:flex-row">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.fullTitle}. All rights reserved.
          </p>
          <p>
            Rated {BUSINESS_INFO.googleRating} ({BUSINESS_INFO.googleReviewCount} Google Reviews) •
            Anakapalli, Andhra Pradesh
          </p>
        </div>
      </div>
    </footer>
  );
}

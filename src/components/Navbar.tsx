import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, createWhatsAppUrl } from '../data/boutiqueData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = createWhatsAppUrl();

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-champagne/25 bg-ivory/95 shadow-sm backdrop-blur-md'
          : 'border-b border-champagne/15 bg-ivory/90 backdrop-blur-sm'
      }`}
    >
      {/* Subtle Top Boutique Info Bar */}
      <div className="hidden border-b border-champagne/15 bg-ivory-warm/80 px-4 py-1.5 text-xs text-cocoa-muted md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <p className="tracking-wide">
            Anakapalli&apos;s Curated Women&apos;s Boutique &amp; Computer Embroidery Studio
          </p>
          <div className="flex items-center gap-5">
            <span>Google Rated {BUSINESS_INFO.googleRating} ({BUSINESS_INFO.googleReviewCount} Reviews)</span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-cocoa transition hover:text-champagne-dark"
            >
              <Phone className="h-3.5 w-3.5 text-champagne-dark" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8"
      >
        <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3 focus:outline-none">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-blush-50 font-serif text-base font-semibold text-cocoa shadow-xs transition group-hover:border-champagne group-hover:bg-blush-100 sm:h-10 sm:w-10 sm:text-lg">
            RC
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-base font-semibold tracking-[0.03em] text-cocoa sm:text-2xl sm:tracking-[0.06em]">
              {BUSINESS_INFO.brandName}
            </span>
            <span className="block truncate text-[8.5px] font-medium tracking-[0.08em] uppercase text-champagne-dark sm:text-[10px] sm:tracking-[0.2em]">
              Computer Embroidery Works
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-1 text-sm font-medium text-cocoa-muted transition hover:text-cocoa after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-champagne after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Prominent WhatsApp CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-cocoa px-3 py-2 text-xs font-semibold tracking-wide text-ivory shadow-sm transition hover:bg-cocoa-muted focus:ring-2 focus:ring-champagne focus:outline-none sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-champagne-light sm:h-4 sm:w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-champagne/30 bg-white text-cocoa transition hover:bg-blush-50 sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-champagne/20 bg-ivory px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-cocoa transition hover:bg-blush-50"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-champagne/20 pt-4">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne/50 bg-white px-4 py-2.5 text-sm font-semibold text-cocoa transition hover:bg-ivory-warm"
            >
              <Phone className="h-4 w-4 text-champagne-dark" />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-4 py-2.5 text-sm font-semibold text-ivory transition hover:bg-cocoa-muted"
            >
              <WhatsAppIcon className="h-4 w-4 text-champagne-light" />
              <span>Enquire</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

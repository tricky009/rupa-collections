import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/boutiqueData';
import type { GalleryCategory, GalleryItem } from '../types/boutique';
import { SectionHeading } from './SectionHeading';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const photoItems = filteredItems.filter((item) => !item.isOwnerPlaceholder && item.image);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') {
        const idx = photoItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0 && photoItems.length > 1) {
          setLightboxItem(photoItems[(idx + 1) % photoItems.length]);
        }
      }
      if (e.key === 'ArrowLeft') {
        const idx = photoItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0 && photoItems.length > 1) {
          setLightboxItem(photoItems[(idx - 1 + photoItems.length) % photoItems.length]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, photoItems]);

  const stepLightbox = (direction: 1 | -1) => {
    if (!lightboxItem || photoItems.length <= 1) return;
    const idx = photoItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx < 0) return;
    setLightboxItem(photoItems[(idx + direction + photoItems.length) % photoItems.length]);
  };

  return (
    <section id="gallery" className="bg-ivory-warm/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Boutique Gallery"
          title="Inside Rupa Collections"
          subtitle="Browse bridal creations, designer blouse silhouettes, and close-up embroidery artistry. Dedicated boutique slots are ready for your latest shop photographs."
        />

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="no-scrollbar mt-10 flex items-center gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'bg-cocoa text-ivory shadow-sm'
                    : 'border border-champagne/35 bg-white text-cocoa-muted hover:border-champagne hover:bg-blush-50 hover:text-cocoa'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) =>
            item.isOwnerPlaceholder || !item.image ? (
              <div
                key={item.id}
                className="bg-silk-gradient flex aspect-[4/3] flex-col items-center justify-between rounded-3xl border-2 border-dashed border-champagne/45 p-6 text-center shadow-xs transition hover:border-champagne"
              >
                <span className="rounded-full border border-champagne/35 bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-champagne-dark">
                  {item.category}
                </span>

                <div className="my-auto flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne/40 bg-white/90 text-champagne-dark shadow-xs">
                    <Camera className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-cocoa">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-cocoa-muted">
                    {item.caption}
                  </p>
                </div>

                {item.placeholderSlotHint && (
                  <p className="rounded-full bg-white/80 px-3 py-1 font-mono text-[10px] text-cocoa-soft">
                    Photo slot: {item.placeholderSlotHint}
                  </p>
                )}
              </div>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-champagne/30 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus:ring-2 focus:ring-champagne focus:outline-none"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`h-full w-full object-cover ${item.imagePosition ?? 'object-center'} transition duration-700 group-hover:scale-105`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/15 to-transparent opacity-80 transition group-hover:opacity-95" />

                <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-cocoa backdrop-blur-xs">
                  {item.category}
                </span>

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-cocoa opacity-0 transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-ivory">
                  <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-ivory/85">{item.caption}</p>
                </div>
              </button>
            )
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && lightboxItem.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-champagne/40 bg-ivory shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close gallery preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-cocoa shadow-md transition hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            {photoItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-cocoa shadow-md transition hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-cocoa shadow-md transition hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="max-h-[72vh] overflow-hidden bg-cocoa/5">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="mx-auto max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-champagne/20 bg-white px-6 py-4">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-champagne-dark">
                {lightboxItem.category}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-cocoa">
                {lightboxItem.title}
              </h3>
              <p className="mt-1 text-sm text-cocoa-muted">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  COLLECTION_CATEGORIES,
  PRODUCTS,
  createWhatsAppUrl,
} from '../data/boutiqueData';
import type { CollectionCategory } from '../types/boutique';
import { ProductCard } from './ProductCard';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CollectionsSection() {
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('All');

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="collections" className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Collections"
          title="Curated Ethnic Wear & Bespoke Blouses"
          subtitle="Explore designer blouses, bridal masterpieces, Maggam artistry, computer embroidery patterns, and festive wear crafted for timeless elegance."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Collection categories"
          className="no-scrollbar mt-10 flex items-center gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible"
        >
          {COLLECTION_CATEGORIES.map((category) => {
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
                {category === 'All' ? 'All Collections' : category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Custom Design Enquiry Banner */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-champagne/35 bg-gradient-to-r from-blush-50 via-white to-ivory-warm p-7 shadow-sm sm:flex-row sm:p-9">
          <div className="max-w-2xl text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-champagne-dark">
              <Sparkles className="h-4 w-4" />
              <span>Personalized Boutique Styling</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-cocoa sm:text-3xl">
              Looking for a Custom Saree-Matched Blouse or Bridal Design?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cocoa-muted sm:text-base">
              Share a photo of your saree on WhatsApp and our team will suggest matching computer
              embroidery, Maggam work, and neckline designs tailored to your budget.
            </p>
          </div>

          <a
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-semibold text-ivory shadow-md transition hover:bg-cocoa-muted"
          >
            <WhatsAppIcon className="h-4 w-4 text-champagne-light" />
            <span>Send Saree Photo on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

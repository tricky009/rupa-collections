import { createWhatsAppUrl } from '../data/boutiqueData';
import type { ProductItem } from '../types/boutique';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const enquiryUrl = createWhatsAppUrl(
    `Hello Rupa Collections, I would like to enquire about "${product.name}" (${product.category}) and your embroidery designs.`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-champagne/25 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-ivory-warm">
        <img
          src={product.image}
          alt={`${product.name} – ${product.category} at Rupa Collections`}
          loading="lazy"
          className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'} transition duration-700 group-hover:scale-105`}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa/35 via-transparent to-transparent opacity-60 transition group-hover:opacity-80" />

        {/* Category Badge */}
        <span className="absolute left-3.5 top-3.5 rounded-full border border-champagne/30 bg-ivory/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-cocoa shadow-xs backdrop-blur-xs">
          {product.category}
        </span>

        {product.tag && (
          <span className="absolute bottom-3.5 left-3.5 rounded-full bg-cocoa/85 px-3 py-1 text-[11px] font-medium tracking-wide text-ivory backdrop-blur-xs">
            {product.tag}
          </span>
        )}
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {product.fabric && (
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-champagne-dark">
              {product.fabric}
            </p>
          )}
          <h3 className="mt-1.5 font-serif text-xl font-semibold text-cocoa sm:text-2xl">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">{product.description}</p>
        </div>

        <div className="mt-5 border-t border-champagne/15 pt-4">
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-champagne/40 bg-blush-50 px-4 py-2.5 text-sm font-semibold text-cocoa transition hover:border-cocoa hover:bg-cocoa hover:text-ivory focus:ring-2 focus:ring-champagne focus:outline-none"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}

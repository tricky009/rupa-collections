import { Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from '../data/boutiqueData';
import { SectionHeading } from './SectionHeading';

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Loved by Women Across Anakapalli"
          subtitle="Real words of appreciation shared by our boutique and computer embroidery customers."
        />

        {/* Google Rating Summary Banner */}
        <div className="mx-auto mt-10 flex max-w-xl flex-col items-center justify-between gap-4 rounded-3xl border border-champagne/35 bg-gradient-to-r from-ivory via-blush-50 to-ivory-warm px-7 py-6 text-center shadow-sm sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-champagne-dark">
              Verified Google Rating
            </p>
            <div className="mt-1 flex items-baseline justify-center gap-2 sm:justify-start">
              <span className="font-serif text-4xl font-semibold text-cocoa">
                {BUSINESS_INFO.googleRating}
              </span>
              <span className="text-sm font-medium text-cocoa-muted">
                based on {BUSINESS_INFO.googleReviewCount} Google reviews
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-full border border-champagne/30 bg-white px-4 py-2 shadow-2xs">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="h-5 w-5 fill-champagne text-champagne" />
            ))}
          </div>
        </div>

        {/* Highlighted Customer Reviews */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-champagne/25 bg-ivory/70 p-7 shadow-xs transition hover:border-champagne/55 hover:bg-ivory"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1" aria-label="5 stars">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-champagne text-champagne"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-champagne/50" />
                </div>

                <blockquote className="mt-5 font-serif text-2xl leading-snug font-medium text-cocoa">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-champagne/20 pt-4 text-xs font-semibold tracking-[0.14em] uppercase text-champagne-dark">
                {review.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import {
  HeartHandshake,
  Palette,
  Scissors,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/boutiqueData';
import type { WhyChooseUsItem } from '../types/boutique';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], typeof Sparkles> = {
  Sparkles,
  ShieldCheck,
  Tag,
  HeartHandshake,
  Scissors,
  Palette,
};

export function WhyChooseUsSection() {
  return (
    <section className="bg-beige/45 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Rupa Promise"
          title="Why Choose Rupa Collections"
          subtitle="Every visit is built around warm personal care, dependable quality, and craftsmanship that makes you feel effortlessly confident."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((feature) => {
            const Icon = ICON_MAP[feature.iconName];
            return (
              <div
                key={feature.id}
                className="group rounded-3xl border border-champagne/25 bg-white p-7 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-champagne/30 bg-blush-50 text-champagne-dark transition group-hover:bg-cocoa group-hover:text-champagne-light">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold capitalize text-cocoa">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cocoa-muted sm:text-base">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

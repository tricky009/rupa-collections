import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl } from '../data/boutiqueData';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const formattedFormWhatsAppUrl = createWhatsAppUrl(
    `Hello Rupa Collections, my name is ${name.trim()} (Phone: ${phone.trim()}). ${message.trim()}`
  );

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit or Reach Out"
          title="Contact Rupa Collections"
          subtitle="Visit our boutique in Anakapalli or connect instantly on phone and WhatsApp for collections, bridal bookings, and custom embroidery enquiries."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Business Details & Map */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-champagne/30 bg-ivory p-7 shadow-xs sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-champagne-dark">
                Boutique &amp; Studio Details
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-cocoa sm:text-3xl">
                {BUSINESS_INFO.fullTitle}
              </h3>

              <div className="mt-6 space-y-4 text-sm text-cocoa-muted sm:text-base">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" />
                  <div>
                    <p className="font-semibold text-cocoa">Address</p>
                    <p className="mt-0.5 leading-relaxed">{BUSINESS_INFO.shortAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" />
                  <div>
                    <p className="font-semibold text-cocoa">Phone &amp; WhatsApp</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block font-medium text-cocoa transition hover:text-champagne-dark"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" />
                  <div>
                    <p className="font-semibold text-cocoa">Website</p>
                    <a
                      href={BUSINESS_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-cocoa underline decoration-champagne/60 underline-offset-4 transition hover:text-champagne-dark"
                    >
                      <span>{BUSINESS_INFO.websiteDisplay}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-champagne/60 bg-white px-5 py-3 text-sm font-semibold text-cocoa shadow-2xs transition hover:bg-blush-50"
                >
                  <Phone className="h-4 w-4 text-champagne-dark" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-5 py-3 text-sm font-semibold text-ivory shadow-sm transition hover:bg-cocoa-muted"
                >
                  <WhatsAppIcon className="h-4 w-4 text-champagne-light" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              <div className="mt-3">
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-champagne/35 bg-ivory-warm px-5 py-2.5 text-sm font-medium text-cocoa transition hover:border-champagne hover:bg-blush-50"
                >
                  <Navigation className="h-4 w-4 text-champagne-dark" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl border border-champagne/30 bg-ivory-warm shadow-xs">
              <iframe
                title="Rupa Collections Anakapalli Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-72"
              />
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-3xl border border-champagne/30 bg-blush-50/55 p-7 shadow-xs sm:p-9">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-champagne-dark">
                Send an Enquiry
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-cocoa sm:text-3xl">
                Custom Blouse &amp; Collection Enquiry Form
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                Share your requirements—whether bridal blouse work, Maggam detailing, or outfit
                availability—and connect with us right away.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-champagne/40 bg-white p-6 text-center shadow-xs">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blush-100 text-cocoa">
                    <CheckCircle2 className="h-6 w-6 text-champagne-dark" />
                  </div>
                  <h4 className="mt-4 font-serif text-2xl font-semibold text-cocoa">
                    Thank You, {name}!
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                    Your enquiry details are ready. Send them directly to our boutique WhatsApp for
                    the fastest response from our team.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <a
                      href={formattedFormWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-3 text-sm font-semibold text-ivory shadow-sm transition hover:bg-cocoa-muted"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-champagne-light" />
                      <span>Send via WhatsApp Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-champagne/40 bg-ivory px-6 py-3 text-sm font-semibold text-cocoa transition hover:bg-blush-50"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-cocoa"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-1.5 w-full rounded-2xl border border-champagne/35 bg-white px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-soft/70 focus:border-champagne focus:ring-2 focus:ring-champagne/25 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-cocoa"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-2xl border border-champagne/35 bg-white px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-soft/70 focus:border-champagne focus:ring-2 focus:ring-champagne/25 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-cocoa"
                    >
                      Message / Design Enquiry
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the bridal blouse, Maggam work, saree collection, or embroidery design you are looking for..."
                      className="mt-1.5 w-full resize-y rounded-2xl border border-champagne/35 bg-white px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-soft/70 focus:border-champagne focus:ring-2 focus:ring-champagne/25 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-semibold text-ivory shadow-md transition hover:bg-cocoa-muted focus:ring-2 focus:ring-champagne focus:outline-none"
                  >
                    <Send className="h-4 w-4 text-champagne-light" />
                    <span>Submit Enquiry</span>
                  </button>

                  <p className="text-center text-xs text-cocoa-soft">
                    Prefer instant chat?{' '}
                    <a
                      href={createWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-cocoa underline decoration-champagne underline-offset-2 hover:text-champagne-dark"
                    >
                      Message us directly on WhatsApp
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

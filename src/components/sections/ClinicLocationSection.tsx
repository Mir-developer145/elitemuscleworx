import { useState } from 'react';
import { Plus, Minus, ExternalLink } from 'lucide-react';
import {
  FAQS,
  MEDIA_ASSETS,
  SITE_CONFIG,
  recordConversionIntent,
  type BookingIntent,
  type PolicyKey,
} from '../../config/siteConfig';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

interface ClinicLocationSectionProps {
  onBook: (intent: BookingIntent) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function ClinicLocationSection({ onBook, onOpenPolicy }: ClinicLocationSectionProps) {
  const [openId, setOpenId] = useState<string | null>('faq-8');

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Location & Booking Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-[#1E1810]">
              <SafeImage
                src={MEDIA_ASSETS.clinicInterior}
                alt="Welcoming boutique reception area representative of Elite Muscleworx in Rockledge, Florida"
                fallbackLabel="Rockledge Clinic"
              />
            </div>
            <p className="-mt-3 font-sans text-[12px] text-[#62615C]">
              Representative interior photography · Official Rockledge clinic photos pending
            </p>

            {/* Restrained Rounded Map */}
            <div className="h-[230px] w-full rounded-[20px] overflow-hidden border border-[#1E1810]/10 bg-[#F8F7F3]">
              <iframe
                title="Map showing Elite Muscleworx at 1203 Admiralty Boulevard, Rockledge, FL 32955"
                src={SITE_CONFIG.address.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale-[30%]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <h2
              id="location-heading"
              className="font-serif-display font-normal text-[clamp(2.4rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.015em] text-[#1E1810]"
            >
              Visit us in <em className="italic">Rockledge.</em>
            </h2>

            <address className="not-italic mt-7 space-y-2 font-sans text-[16px] leading-[1.65] text-[#62615C]">
              <p className="font-semibold text-[#1E1810]">{SITE_CONFIG.businessName}</p>
              <p>
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.zip}
              </p>
              <p className="pt-2">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  onClick={() => recordConversionIntent('phone_click_location')}
                  className="font-semibold text-[#1E1810] hover:underline tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="text-[#1E1810] hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
            </address>

            <div className="mt-7 pt-7 border-t border-[#1E1810]/12">
              <dl className="grid grid-cols-[105px_1fr] gap-y-2 gap-x-4 font-sans text-[14.5px]">
                {SITE_CONFIG.hoursProvisional.map((row) => (
                  <div key={row.day} className="contents">
                    <dt className="font-medium text-[#1E1810]">{row.day}</dt>
                    <dd className="text-[#62615C] tabular-nums">{row.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-sans text-[12px] text-[#62615C]">
                Provisional hours from Vagaro listing (differs from existing website — confirm
                before publication).
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                showArrow
                onClick={() =>
                  onBook({
                    label: 'Book Appointment',
                    category: 'general',
                    targetUrl: SITE_CONFIG.vagaro.generalBooking,
                  })
                }
              >
                Book Appointment
              </Button>
              <Button
                variant="secondary-light"
                href={SITE_CONFIG.address.directionsUrl}
                external
                onClick={() => recordConversionIntent('directions_click')}
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </div>

            <p className="mt-6 font-sans text-[13px] text-[#4B4F58]">
              Online scheduling, rescheduling, and payments are managed directly through Vagaro.
            </p>
          </div>
        </div>

        {/* Clean Frequently Asked Questions Accordion */}
        <div
          id="faq"
          className="mt-20 pt-16 border-t border-[#1E1810]/12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          <div className="lg:col-span-4">
            <h3 className="font-serif-display font-normal text-[36px] md:text-[42px] leading-[1.08] text-[#1E1810]">
              Common <em className="italic">questions.</em>
            </h3>
            <p className="mt-4 font-sans text-[15px] leading-[1.68] text-[#62615C]">
              Helpful details on appointments, therapist selection, and our cancellation policy.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#1E1810]/12 border-y border-[#1E1810]/12">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              const buttonId = `${faq.id}-button`;

              return (
                <div key={faq.id}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="font-serif-display font-medium text-[22px] leading-[1.25] text-[#1E1810]">
                      {faq.question}
                    </span>
                    <span
                      className="shrink-0 w-8 h-8 rounded-full bg-[#F8F7F3] flex items-center justify-center text-[#1E1810] group-hover:bg-[#F9C349] transition-colors"
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    data-open={isOpen}
                    className="accordion-panel"
                  >
                    <div className="accordion-inner">
                      <div className="pb-5 pr-10 space-y-2.5 font-sans text-[15px] leading-[1.7] text-[#62615C]">
                        {faq.answer.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                        {faq.linkLabel && faq.linkPolicy && (
                          <button
                            type="button"
                            onClick={() => onOpenPolicy(faq.linkPolicy!)}
                            className="inline-block mt-1 font-sans text-[14px] font-semibold text-[#1E1810] underline underline-offset-4 decoration-[#F9C349] cursor-pointer"
                          >
                            {faq.linkLabel}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

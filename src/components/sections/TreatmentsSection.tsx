import { useState } from 'react';
import { ArrowUpRight, PhoneCall } from 'lucide-react';
import {
  CONSULTATION_SERVICE,
  SITE_CONFIG,
  TREATMENTS,
  type BookingIntent,
  type TreatmentItem,
} from '../../config/siteConfig';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

interface TreatmentsSectionProps {
  onBook: (intent: BookingIntent) => void;
}

function ServiceCard({
  treatment,
  onBook,
}: {
  treatment: TreatmentItem;
  onBook: (intent: BookingIntent) => void;
}) {
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);
  const activeTier = treatment.tiers[selectedTierIdx] ?? treatment.tiers[0];

  const handleBook = () => {
    onBook({
      label: `${treatment.title} (${activeTier.duration} — ${activeTier.price})`,
      category: 'treatment',
      targetUrl: SITE_CONFIG.vagaro.treatments[treatment.id] || SITE_CONFIG.vagaro.allTreatments,
    });
  };

  return (
    <article className="group flex flex-col rounded-[24px] bg-[#FFFFFF] border border-[#1E1810]/8 shadow-[0_14px_38px_-28px_rgba(30,24,16,0.22)] hover:shadow-[0_26px_54px_-26px_rgba(30,24,16,0.3)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
      {/* Photography */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#1E1810]">
        <SafeImage
          src={treatment.image}
          alt={treatment.imageAlt}
          objectPosition={treatment.objectPosition || 'object-center'}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1E1810]/45 via-transparent to-transparent"
        />
      </div>

      {/* Card Body */}
      <div className="p-6 lg:p-7 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif-display font-medium text-[27px] leading-[1.14] text-[#1E1810]">
            {treatment.title}
          </h3>
        </div>

        <p className="mt-3 font-sans text-[14.5px] leading-[1.64] text-[#62615C] flex-1">
          {treatment.description}
        </p>

        {/* Interactive Duration & Exact Vagaro Pricing Selector */}
        {treatment.tiers.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={`Select duration for ${treatment.title}`}>
            {treatment.tiers.map((tier, idx) => {
              const active = idx === selectedTierIdx;
              return (
                <button
                  key={tier.duration}
                  type="button"
                  onClick={() => setSelectedTierIdx(idx)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-full font-sans text-[12.5px] tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1E1810] text-[#F8F7F3] font-semibold'
                      : 'bg-[#F8F7F3] text-[#4B4F58] hover:text-[#1E1810]'
                  }`}
                >
                  {tier.duration} · {tier.price}
                </button>
              );
            })}
          </div>
        )}

        {/* Flush Bottom Selected Price & Book Action */}
        <div className="mt-6 pt-5 border-t border-[#1E1810]/10 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-sans text-[11px] uppercase tracking-[0.08em] text-[#4B4F58]">
              {treatment.tiers.length === 1 && treatment.pricePrefix === 'Starting at'
                ? 'Starting at'
                : activeTier.duration}
            </span>
            <span className="mt-0.5 font-serif-display font-medium text-[28px] leading-none text-[#1E1810] tabular-nums">
              {activeTier.price}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBook}
            aria-label={`Book ${treatment.title} ${activeTier.duration} for ${activeTier.price}`}
            className="inline-flex items-center gap-2 rounded-full pl-5 pr-2 py-2 bg-[#F8F7F3] text-[#1E1810] font-sans text-[13.5px] font-semibold hover:bg-[#F9C349] transition-colors duration-200 cursor-pointer shrink-0 group/book"
          >
            <span>{treatment.ctaLabel}</span>
            <span className="w-7 h-7 rounded-full bg-[#FFFFFF] flex items-center justify-center transition-colors">
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function TreatmentsSection({ onBook }: TreatmentsSectionProps) {
  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="bg-[#F8F7F3] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-xl">
            <h2
              id="treatments-heading"
              className="font-serif-display font-normal text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.015em] text-[#1E1810]"
            >
              Services &amp; <em className="italic">rates.</em>
            </h2>
            <p className="mt-4 font-sans text-[16px] md:text-[17px] leading-[1.68] text-[#62615C]">
              Select your preferred session length to view transparent Vagaro pricing and book directly.
            </p>
          </div>

          <Button
            variant="secondary-light"
            showArrow
            onClick={() =>
              onBook({
                label: 'View All Services on Vagaro',
                category: 'general',
                targetUrl: SITE_CONFIG.vagaro.allTreatments,
              })
            }
          >
            Full Menu on Vagaro
          </Button>
        </div>

        {/* 6 Core Services with Verified Interactive Vagaro Duration & Rate Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {TREATMENTS.map((treatment) => (
            <ServiceCard key={treatment.id} treatment={treatment} onBook={onBook} />
          ))}
        </div>

        {/* Complimentary 15-Minute Consultation Call Strip */}
        <div className="mt-10 rounded-[24px] bg-[#1E1810] text-[#FFFFFF] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-full bg-[#F9C349]/15 border border-[#F9C349]/40 flex items-center justify-center shrink-0 mt-0.5">
              <PhoneCall className="w-5 h-5 text-[#F9C349]" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-serif-display font-medium text-[26px] leading-[1.18] text-[#FFFFFF]">
                  {CONSULTATION_SERVICE.title}
                </h3>
                <span className="font-sans text-[14px] font-semibold text-[#F9C349] tabular-nums">
                  {CONSULTATION_SERVICE.price} · Complimentary
                </span>
              </div>
              <p className="mt-2 font-sans text-[14.5px] leading-[1.65] text-[#F8F7F3]/80">
                {CONSULTATION_SERVICE.description}
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            showArrow
            onClick={() =>
              onBook({
                label: CONSULTATION_SERVICE.title,
                category: 'treatment',
                targetUrl: SITE_CONFIG.vagaro.allTreatments,
              })
            }
          >
            {CONSULTATION_SERVICE.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}

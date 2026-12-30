import { useEffect, useRef } from 'react';
import { X, Phone, ExternalLink, CalendarCheck } from 'lucide-react';
import { SITE_CONFIG, POLICIES, type BookingIntent, type PolicyKey } from '../../config/siteConfig';
import { Button } from './Button';

interface BookingModalProps {
  intent: BookingIntent | null;
  onClose: () => void;
}

export function BookingModal({ intent, onClose }: BookingModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!intent) return;
    closeRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [intent, onClose]);

  if (!intent) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FFFFFF] border border-[#1E1810]/15 p-8 md:p-10 text-[#1E1810]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[2px] w-full bg-[#F9C349] absolute top-0 left-0" aria-hidden="true" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 p-2 text-[#4B4F58] hover:text-[#1E1810] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4B4F58]">
          <CalendarCheck className="w-4 h-4 text-[#FFB100]" aria-hidden="true" />
          <span>Vagaro Online Booking</span>
        </div>

        <h3
          id="booking-modal-title"
          className="mt-3 font-serif-display text-[28px] md:text-[32px] leading-[1.18] text-[#1E1810]"
        >
          {intent.label}
        </h3>

        <p className="mt-4 font-sans text-[15px] leading-[1.65] text-[#62615C]">
          Elite Muscleworx manages live availability, scheduling, gift cards, packages, and secure
          payments directly through Vagaro.
        </p>

        <div className="mt-5 p-4 bg-[#F8F7F3] border border-[#1E1810]/10 font-sans text-[13px] leading-[1.6] text-[#4B4F58]">
          <strong className="text-[#1E1810] font-semibold">Integration status:</strong> Direct
          deep-link URL pending final verification with the clinic. Once confirmed, update{' '}
          <code className="font-mono text-[12px] bg-white px-1.5 py-0.5 border border-[#1E1810]/10">
            siteConfig.ts
          </code>{' '}
          to link directly to this Vagaro destination without displaying this dialog.
          {intent.note && <span className="block mt-2 text-[#1E1810]">{intent.note}</span>}
        </div>

        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <Button
            href={SITE_CONFIG.websiteUrl}
            external
            variant="primary"
            showArrow
            className="flex-1"
          >
            Visit Existing Site
          </Button>
          <Button
            href={SITE_CONFIG.contact.phoneHref}
            variant="secondary-light"
            className="flex-1"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </Button>
        </div>

        <div className="mt-5 pt-4 border-t border-[#1E1810]/10 flex items-center justify-between text-[12px] text-[#4B4F58]">
          <span>{SITE_CONFIG.address.full}</span>
          <a
            href={SITE_CONFIG.address.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#1E1810] hover:underline"
          >
            <span>Map</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

interface PolicyModalProps {
  policyKey: PolicyKey | null;
  onClose: () => void;
}

export function PolicyModal({ policyKey, onClose }: PolicyModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!policyKey) return;
    closeRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [policyKey, onClose]);

  if (!policyKey) return null;
  const policy = POLICIES[policyKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#FFFFFF] border border-[#1E1810]/15 p-8 md:p-10 text-[#1E1810] max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[2px] w-full bg-[#F9C349] absolute top-0 left-0" aria-hidden="true" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close policy dialog"
          className="absolute top-5 right-5 p-2 text-[#4B4F58] hover:text-[#1E1810] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4B4F58]">
          Elite Muscleworx Policy
        </p>
        <h3
          id="policy-modal-title"
          className="mt-2 font-serif-display text-[30px] leading-[1.15] text-[#1E1810]"
        >
          {policy.title}
        </h3>
        <div className="mt-6 space-y-4 font-sans text-[15px] leading-[1.7] text-[#62615C]">
          {policy.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 pt-5 border-t border-[#1E1810]/10">
          <Button variant="secondary-light" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

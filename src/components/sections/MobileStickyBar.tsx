import { Phone, CalendarCheck } from 'lucide-react';
import { SITE_CONFIG, recordConversionIntent, type BookingIntent } from '../../config/siteConfig';

interface MobileStickyBarProps {
  onBook: (intent: BookingIntent) => void;
}

export function MobileStickyBar({ onBook }: MobileStickyBarProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-[#000000] border-t border-[#F9C349]/40 grid grid-cols-2"
      aria-label="Quick mobile actions"
    >
      <a
        href={SITE_CONFIG.contact.phoneHref}
        onClick={() => recordConversionIntent('phone_click_mobile_sticky')}
        className="h-14 flex items-center justify-center gap-2 font-sans text-[14px] font-semibold text-[#F8F7F3] active:bg-[#1E1810]"
      >
        <Phone className="w-4 h-4 text-[#F9C349]" aria-hidden="true" />
        <span>Call Us</span>
      </a>
      <button
        type="button"
        onClick={() =>
          onBook({
            label: 'Book Your Appointment',
            category: 'general',
            targetUrl: SITE_CONFIG.vagaro.generalBooking,
          })
        }
        className="h-14 flex items-center justify-center gap-2 bg-[#F9C349] active:bg-[#FFB100] font-sans text-[14px] font-semibold text-[#1E1810] cursor-pointer"
      >
        <CalendarCheck className="w-4 h-4" aria-hidden="true" />
        <span>Book Now</span>
      </button>
    </div>
  );
}

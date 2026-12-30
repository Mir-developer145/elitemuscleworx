import { ExternalLink, Phone } from 'lucide-react';
import {
  NAV_ITEMS,
  SITE_CONFIG,
  recordConversionIntent,
  type BookingIntent,
  type PolicyKey,
} from '../../config/siteConfig';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

interface FooterProps {
  onBook: (intent: BookingIntent) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export function Footer({ onBook, onOpenPolicy }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FFFFFF] px-2.5 sm:px-4 lg:px-5 pt-4 pb-20 md:pb-5">
      {/* Compact Ofuro-inspired rounded deep-espresso & black footer */}
      <div className="mx-auto max-w-[1400px] rounded-[28px] md:rounded-[34px] bg-[#000000] text-[#F8F7F3] px-6 sm:px-10 lg:px-14 pt-14 md:pt-16 pb-10">
        {/* Top booking strip */}
        <div className="pb-12 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="font-serif-display font-normal text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.05] text-[#FFFFFF] max-w-xl">
            Ready for your next <em className="italic text-[#F9C349]">treatment?</em>
          </h2>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Button
              variant="primary"
              showArrow
              onClick={() =>
                onBook({
                  label: 'Book Your Appointment',
                  category: 'general',
                  targetUrl: SITE_CONFIG.vagaro.generalBooking,
                })
              }
            >
              Book Appointment
            </Button>
            <Button
              variant="secondary-dark"
              href={SITE_CONFIG.contact.phoneHref}
              onClick={() => recordConversionIntent('phone_click_footer_cta')}
            >
              <Phone className="w-4 h-4 text-[#F9C349]" aria-hidden="true" />
              <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
            </Button>
          </div>
        </div>

        {/* Clean 4-column footer links */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" aria-label="Elite Muscleworx Home" className="inline-block">
              <BrandLogo variant="footer" />
            </a>
            <p className="font-sans text-[13.5px] leading-[1.65] text-[#F8F7F3]/70 max-w-[30ch]">
              Medical massage, sports massage, and performance therapy in Rockledge, Florida.
            </p>
            <p className="font-sans text-[12px] text-[#F8F7F3]/55">
              Massage Establishment License #{SITE_CONFIG.licenseNumber}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-[#F8F7F3]/50 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 font-sans text-[14px] text-[#F8F7F3]/82">
              {NAV_ITEMS.filter((i) => i.href !== '#home').map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#F9C349] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-[#F8F7F3]/50 mb-4">
              Location
            </h3>
            <address className="not-italic space-y-2 font-sans text-[14px] leading-[1.6] text-[#F8F7F3]/82">
              <p>
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}{' '}
                {SITE_CONFIG.address.zip}
              </p>
              <p>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-[#F9C349] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="hover:text-[#F9C349] transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-[#F8F7F3]/50 mb-4">
              Hours &amp; Social
            </h3>
            <p className="font-sans text-[13.5px] leading-[1.65] text-[#F8F7F3]/75">
              Mon–Tue: 7 AM – 8 PM · Wed, Fri: 7 AM – 3 PM · Thu: 7 AM – 7 PM · Sun: 9 AM – 8 PM
              · Sat: Closed
            </p>
            <p className="mt-1 font-sans text-[11.5px] text-[#F8F7F3]/50">
              Provisional schedule — confirm before launch
            </p>
            <div className="mt-5 flex items-center gap-5 font-sans text-[14px] text-[#F8F7F3]/82">
              <a
                href={SITE_CONFIG.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F9C349] transition-colors inline-flex items-center gap-1"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3 opacity-55" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F9C349] transition-colors inline-flex items-center gap-1"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3 opacity-55" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal bottom line */}
        <div className="pt-7 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-[12.5px] text-[#F8F7F3]/55">
          <p>© {year} Elite Muscleworx. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-[#F9C349] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('cancellation')}
              className="hover:text-[#F9C349] transition-colors cursor-pointer"
            >
              Cancellation Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('accessibility')}
              className="hover:text-[#F9C349] transition-colors cursor-pointer"
            >
              Accessibility
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

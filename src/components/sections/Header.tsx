import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG, recordConversionIntent, type BookingIntent } from '../../config/siteConfig';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

interface HeaderProps {
  onBook: (intent: BookingIntent) => void;
}

export function Header({ onBook }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleBookClick = () => {
    setMobileOpen(false);
    onBook({
      label: 'Book Appointment',
      category: 'general',
      targetUrl: SITE_CONFIG.vagaro.generalBooking,
    });
  };

  return (
    <>
      {/* Ofuro-inspired floating rounded navigation header integrated cleanly over the inset hero */}
      <header className="fixed top-4 md:top-6 inset-x-0 z-40 px-4 sm:px-7 lg:px-10 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-[1320px] h-[72px] md:h-[82px] px-4 sm:px-6 lg:px-7 rounded-full flex items-center justify-between gap-6 transition-all duration-300 border ${
            scrolled
              ? 'bg-[#1E1810]/96 backdrop-blur-md border-white/12 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.45)]'
              : 'bg-[#1E1810]/84 backdrop-blur-md border-white/12'
          }`}
        >
          <a
            href="#home"
            aria-label="Elite Muscleworx Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9C349]"
          >
            <BrandLogo variant="nav" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-[14px] font-medium text-[#F8F7F3]/86 hover:text-[#FFFFFF] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <Button
              variant="primary"
              onClick={handleBookClick}
              className="!h-[44px] !px-6 !text-[13.5px]"
            >
              Book Appointment
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#F8F7F3] hover:text-[#F9C349] transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="absolute right-3 top-3 bottom-3 w-[calc(100%-24px)] max-w-sm rounded-[24px] bg-[#1E1810] border border-white/12 flex flex-col justify-between p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/12">
                <BrandLogo variant="nav" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#F8F7F3] hover:text-[#F9C349] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Mobile Menu Links" className="mt-4 flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3.5 border-b border-white/10 font-serif-display text-[25px] font-normal text-[#F8F7F3] hover:text-[#F9C349] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-8 pt-5 border-t border-white/12 space-y-3">
              <Button variant="primary" fullWidth onClick={handleBookClick}>
                Book Appointment
              </Button>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() => recordConversionIntent('phone_click_mobile_menu')}
                className="flex items-center justify-center gap-2 h-11 text-[#F8F7F3]/90 hover:text-[#F9C349] font-sans text-[14.5px] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F9C349]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

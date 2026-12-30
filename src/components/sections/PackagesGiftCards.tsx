import { SITE_CONFIG, type BookingIntent } from '../../config/siteConfig';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

interface PackagesGiftCardsProps {
  onBook: (intent: BookingIntent) => void;
}

export function PackagesGiftCards({ onBook }: PackagesGiftCardsProps) {
  return (
    <section
      id="gifts"
      aria-labelledby="gifts-heading"
      className="bg-[#F8F7F3] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="rounded-[28px] md:rounded-[34px] bg-[#FFFFFF] border border-[#1E1810]/8 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Branded Matte Obsidian & Gold Gift Card Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[460px] aspect-[1.6/1] rounded-[18px] bg-[#0B0907] p-8 sm:p-10 flex flex-col justify-between shadow-[0_28px_60px_-28px_rgba(30,24,16,0.42)]">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-[12px] border border-[#F9C349]/32 pointer-events-none"
              />
              <div className="relative z-10">
                <BrandLogo variant="card" />
              </div>
              <div className="relative z-10 flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif-display italic text-[22px] text-[#F9C349] leading-none">
                    Gift Card
                  </p>
                  <p className="mt-2 font-sans text-[12px] tracking-[0.06em] text-[#F8F7F3]/72">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>
                <p className="font-sans text-[11px] tracking-[0.1em] uppercase text-[#F8F7F3]/55 whitespace-nowrap">
                  Rockledge, FL
                </p>
              </div>
            </div>
          </div>

          {/* Gift Card & Packages Content */}
          <div className="lg:col-span-6 max-w-lg">
            <h2
              id="gifts-heading"
              className="font-serif-display font-normal text-[clamp(2.5rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.015em] text-[#1E1810]"
            >
              Give the gift of <em className="italic">feeling better.</em>
            </h2>

            <p className="mt-6 font-sans text-[16px] md:text-[17px] leading-[1.7] text-[#62615C]">
              Treat someone you care about to personalized therapeutic massage, or explore
              available massage packages to support consistent recovery throughout the year.
            </p>

            <p className="mt-3 font-sans text-[13.5px] text-[#4B4F58]">
              Gift card options and confirmed package availability are handled through Vagaro.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                showArrow
                onClick={() =>
                  onBook({
                    label: 'Purchase a Gift Card',
                    category: 'gift-cards',
                    targetUrl: SITE_CONFIG.vagaro.giftCards,
                    note: 'Gift card denominations and checkout are processed directly on Vagaro.',
                  })
                }
              >
                Purchase a Gift Card
              </Button>
              <Button
                variant="secondary-light"
                onClick={() =>
                  onBook({
                    label: 'Explore Massage Packages',
                    category: 'packages',
                    targetUrl: SITE_CONFIG.vagaro.packages,
                    note: 'Package availability and pricing are confirmed on Vagaro.',
                  })
                }
              >
                Explore Packages
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

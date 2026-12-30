import { ArrowRight, Star } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG, type BookingIntent } from '../../config/siteConfig';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

interface HeroSectionProps {
  onBook: (intent: BookingIntent) => void;
}

export function HeroSection({ onBook }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-label="Elite Muscleworx Hero"
      className="bg-[#F8F7F3] pt-2.5 sm:pt-3.5 px-2.5 sm:px-4 lg:px-5 pb-6"
    >
      {/* Inset large-format rounded photographic hero frame */}
      <div className="relative mx-auto max-w-[1400px] min-h-[680px] sm:min-h-[720px] lg:min-h-[820px] rounded-[24px] md:rounded-[30px] overflow-hidden bg-[#1E1810] flex items-end">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA_ASSETS.heroTherapy}
            alt="Therapist performing focused deep tissue and sports massage therapy on an athlete's upper back and shoulder"
            loading="eager"
            objectPosition="object-[62%_28%]"
          />
          {/* Warm refined tonal scrim maintaining natural photography feel */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1A140D]/86 via-[#1E1810]/52 to-[#1E1810]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1A140D]/82 via-transparent to-[#1A140D]/32"
          />
        </div>

        {/* Hero Typography + Featured Treatment Panel */}
        <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14 pt-32 pb-10 sm:pb-14 lg:pb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-[660px]">
            <h1 className="font-serif-display font-normal text-[clamp(3.25rem,7vw,5.6rem)] leading-[0.98] tracking-[-0.02em] text-[#FFFFFF]">
              Precision <em className="italic font-normal text-[#F9C349]">Therapy.</em>
              <br />
              Elite <em className="italic font-normal">Results.</em>
            </h1>

            <p className="mt-6 font-sans text-[16px] sm:text-[18px] leading-[1.65] text-[#F8F7F3]/88 max-w-[46ch]">
              Personalized medical massage and performance therapy in Rockledge, Florida,
              designed around your body and recovery goals.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                showArrow
                onClick={() =>
                  onBook({
                    label: 'Book Your Treatment',
                    category: 'general',
                    targetUrl: SITE_CONFIG.vagaro.generalBooking,
                  })
                }
              >
                Book Your Treatment
              </Button>
              <Button variant="secondary-dark" href="#treatments">
                Explore Treatments
              </Button>
            </div>

            <div className="mt-9 flex items-center gap-2.5 text-[13.5px] font-sans text-[#F8F7F3]/86">
              <span className="inline-flex items-center gap-0.5 text-[#F9C349]" aria-label="5.0 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#F9C349] stroke-[#F9C349]" aria-hidden="true" />
                ))}
              </span>
              <span className="tabular-nums">
                {SITE_CONFIG.rating} rating · {SITE_CONFIG.reviewCount} Vagaro reviews
              </span>
            </div>
          </div>

          {/* Discreet Featured Treatment Panel */}
          <div className="w-full max-w-[300px] rounded-[20px] bg-[#1E1810]/82 backdrop-blur-md border border-white/14 p-6 text-[#FFFFFF] shrink-0">
            <p className="font-sans text-[12px] text-[#F8F7F3]/68">Featured Treatment</p>
            <h2 className="mt-1.5 font-serif-display text-[28px] leading-[1.1] text-[#FFFFFF]">
              Performance <em className="italic">Therapy</em>
            </h2>
            <p className="mt-2 font-sans text-[14.5px] text-[#F9C349] tabular-nums">
              60 min $120 · 90 min $160 · 120 min $200
            </p>
            <button
              type="button"
              onClick={() =>
                onBook({
                  label: 'Performance Therapy (60 Minutes — $120)',
                  category: 'treatment',
                  targetUrl: SITE_CONFIG.vagaro.treatments['performance-therapy'],
                  note: 'Check live appointment availability directly on Vagaro.',
                })
              }
              className="mt-5 pt-4 border-t border-white/14 w-full flex items-center justify-between font-sans text-[13.5px] font-medium text-[#FFFFFF] hover:text-[#F9C349] transition-colors cursor-pointer group"
            >
              <span>View Available Appointments</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

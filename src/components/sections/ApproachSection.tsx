import { MEDIA_ASSETS, SITE_CONFIG, type BookingIntent } from '../../config/siteConfig';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

interface ApproachSectionProps {
  onBook: (intent: BookingIntent) => void;
}

export function ApproachSection({ onBook }: ApproachSectionProps) {
  const journey = [
    {
      title: 'Understand your needs',
      description: 'Discuss areas of discomfort, activity demands, and session priorities.',
    },
    {
      title: 'Choose your treatment',
      description: 'Select the therapeutic modality and preferred therapist inside Vagaro.',
    },
    {
      title: 'Receive personalized care',
      description: 'Focused, hands-on techniques adapted to your comfort and tissue response.',
    },
    {
      title: 'Continue working toward your recovery goals',
      description: 'Consistent care designed to support mobility, recovery, and performance.',
    },
  ];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-[#FFFFFF] pb-20 md:pb-28 px-2.5 sm:px-4 lg:px-5"
    >
      {/* Expansive rounded deep-espresso signature section */}
      <div className="mx-auto max-w-[1400px] rounded-[28px] md:rounded-[36px] bg-[#1E1810] text-[#FFFFFF] px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <h2
              id="approach-heading"
              className="font-serif-display font-normal text-[clamp(2.75rem,5vw,4.35rem)] leading-[1.03] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Your recovery,
              <br />
              <em className="italic text-[#F9C349]">your way.</em>
            </h2>

            <p className="mt-6 font-sans text-[16px] md:text-[17px] leading-[1.7] text-[#F8F7F3]/80 max-w-[46ch]">
              Every appointment follows a straightforward, client-centered rhythm focused on
              what your body needs today.
            </p>

            <ol className="mt-10 divide-y divide-[#F9C349]/22 border-y border-[#F9C349]/22">
              {journey.map((step) => (
                <li key={step.title} className="py-5">
                  <h3 className="font-serif-display font-medium text-[24px] leading-[1.2] text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[14.5px] leading-[1.62] text-[#F8F7F3]/74">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-9">
              <Button
                variant="primary"
                showArrow
                onClick={() =>
                  onBook({
                    label: 'Schedule Your Session',
                    category: 'general',
                    targetUrl: SITE_CONFIG.vagaro.generalBooking,
                  })
                }
              >
                Book Your Session
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/4.6] w-full rounded-[24px] overflow-hidden bg-[#000000]">
              <SafeImage
                src={MEDIA_ASSETS.treatmentDeepTissue}
                alt="Therapist applying steady forearm pressure during a personalized recovery treatment"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

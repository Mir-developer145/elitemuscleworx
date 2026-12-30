import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, THERAPISTS, type BookingIntent } from '../../config/siteConfig';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

interface TherapistsSectionProps {
  onBook: (intent: BookingIntent) => void;
}

export function TherapistsSection({ onBook }: TherapistsSectionProps) {
  const lead = THERAPISTS.find((t) => t.featured);

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-[#F8F7F3] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-xl">
            <h2
              id="team-heading"
              className="font-serif-display font-normal text-[clamp(2.5rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.015em] text-[#1E1810]"
            >
              Meet our <em className="italic">therapists.</em>
            </h2>
            <p className="mt-4 font-sans text-[16px] md:text-[17px] leading-[1.68] text-[#62615C]">
              Experienced hands and attentive care dedicated to your individual comfort and goals.
            </p>
          </div>
          <Button
            variant="secondary-light"
            showArrow
            onClick={() =>
              onBook({
                label: 'Select a Therapist on Vagaro',
                category: 'general',
                targetUrl: SITE_CONFIG.vagaro.generalBooking,
              })
            }
          >
            View Availability
          </Button>
        </div>

        {/* Elevated Editorial Practitioner Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {THERAPISTS.map((member) => {
            const firstName = member.name.split(' ')[0];
            return (
              <article
                key={member.id}
                onClick={() =>
                  onBook({
                    label: member.ctaLabel,
                    category: 'therapist',
                    targetUrl: SITE_CONFIG.vagaro.therapists[member.id],
                  })
                }
                className="group flex flex-col rounded-[24px] bg-[#FFFFFF] border border-[#1E1810]/8 shadow-[0_14px_38px_-28px_rgba(30,24,16,0.2)] hover:shadow-[0_24px_52px_-26px_rgba(30,24,16,0.3)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Portrait */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAE6DC]">
                  <SafeImage
                    src={member.portraitSrc}
                    alt={`Representative placeholder portrait for ${member.name}, ${member.role}`}
                    fallbackLabel={member.name}
                    objectPosition="object-top"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1810]/60 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFFFF]">
                    {member.featured && (
                      <span className="block w-8 h-[2px] bg-[#F9C349] mb-2" aria-hidden="true" />
                    )}
                    <p className="font-sans text-[12px] font-medium text-[#F8F7F3]/85">
                      {member.role}
                    </p>
                    <h3 className="mt-0.5 font-serif-display font-medium text-[27px] leading-[1.12] text-[#FFFFFF]">
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Clean Editorial Card Footer */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <p className="font-sans text-[14px] leading-[1.64] text-[#62615C] flex-1">
                    {member.bio}
                  </p>
                  {member.confirmationNote && (
                    <p className="mt-2.5 font-sans text-[11.5px] text-[#4B4F58]">
                      {member.confirmationNote}
                    </p>
                  )}

                  <div className="mt-5 pt-4 border-t border-[#1E1810]/10 flex items-center justify-between gap-3">
                    <span className="font-sans text-[13.5px] font-semibold text-[#1E1810]">
                      Book with {firstName}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-full bg-[#F8F7F3] group-hover:bg-[#F9C349] flex items-center justify-center text-[#1E1810] transition-colors duration-200 shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 font-sans text-[12px] text-[#62615C]">
          Representative placeholder portraits shown until official Elite Muscleworx team
          photographs are provided.
        </p>

        {/* Owner Statement — Editorial Pull Quote */}
        {lead?.quote && (
          <blockquote className="mt-14 pt-10 border-t border-[#1E1810]/12 flex flex-col lg:flex-row lg:items-baseline justify-between gap-6">
            <p className="font-serif-display italic font-normal text-[clamp(1.65rem,2.7vw,2.3rem)] leading-[1.3] text-[#1E1810] max-w-3xl">
              “{lead.quote}”
            </p>
            <footer className="font-sans text-[14px] text-[#4B4F58] shrink-0">
              <strong className="font-semibold text-[#1E1810]">{lead.name}</strong> · {lead.role}
            </footer>
          </blockquote>
        )}
      </div>
    </section>
  );
}

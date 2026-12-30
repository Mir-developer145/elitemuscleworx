import { MEDIA_ASSETS, SITE_CONFIG } from '../../config/siteConfig';
import { SafeImage } from '../ui/SafeImage';

export function AboutSection() {
  const credentials = [
    { value: SITE_CONFIG.rating, label: 'Customer rating' },
    { value: `${SITE_CONFIG.reviewCount}`, label: 'Vagaro reviews' },
    { value: SITE_CONFIG.licenseNumber, label: 'Massage establishment license' },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FFFFFF] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Large Rounded Authentic Studio Image */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/4.2] w-full rounded-[24px] overflow-hidden bg-[#1E1810]">
              <SafeImage
                src={MEDIA_ASSETS.aboutRoom}
                alt="Warm therapeutic massage suite representative of Elite Muscleworx"
                fallbackLabel="Elite Muscleworx Suite"
              />
            </div>
            <p className="mt-3 font-sans text-[12px] text-[#62615C]">
              Representative studio interior · Official clinic photography pending
            </p>
          </div>

          {/* Editorial Narrative + Typographic Credibility Row */}
          <div className="lg:col-span-6 lg:pl-4">
            <h2
              id="about-heading"
              className="font-serif-display font-normal text-[clamp(2.5rem,4.5vw,3.9rem)] leading-[1.06] tracking-[-0.015em] text-[#1E1810]"
            >
              Care with <em className="italic">purpose.</em>
              <br />
              Treatment with <em className="italic">precision.</em>
            </h2>

            <div className="mt-7 space-y-5 font-sans text-[16px] md:text-[17px] leading-[1.74] text-[#62615C] max-w-[50ch]">
              <p>
                Elite Muscleworx is a premier massage therapy practice dedicated to
                high-performance deep-tissue massage, medical massage, sports massage, and
                injury recovery support in Rockledge, Florida.
              </p>
              <p>
                Founded on precision, expertise, and individualized care, every session is
                built around your body’s needs—whether you are training hard, managing daily
                muscular tension, or working back toward comfortable movement.
              </p>
            </div>

            <dl className="mt-12 pt-9 border-t border-[#1E1810]/14 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {credentials.map((item) => (
                <div key={item.label}>
                  <dd className="font-serif-display font-medium text-[40px] leading-none text-[#1E1810] tabular-nums">
                    {item.value}
                  </dd>
                  <dt className="mt-2 font-sans text-[13.5px] leading-[1.45] text-[#4B4F58]">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

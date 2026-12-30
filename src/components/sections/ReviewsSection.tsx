import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS, SITE_CONFIG, type BookingIntent } from '../../config/siteConfig';
import { Button } from '../ui/Button';

interface ReviewsSectionProps {
  onBook: (intent: BookingIntent) => void;
}

const AUTO_ADVANCE_MS = 5500;

export function ReviewsSection({ onBook }: ReviewsSectionProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const total = REVIEWS.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const next = useCallback(() => {
    setFeaturedIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setFeaturedIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(next, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, next]);

  const featured = REVIEWS[featuredIndex];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#FFFFFF] py-20 md:py-28 lg:py-32"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10 text-center">
        <div className="inline-flex items-center gap-3 text-[14px] font-sans text-[#4B4F58] mb-8">
          <span className="inline-flex items-center gap-0.5 text-[#F9C349]" aria-label="5.0 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#F9C349] stroke-[#F9C349]" aria-hidden="true" />
            ))}
          </span>
          <span className="tabular-nums">
            <strong className="font-semibold text-[#1E1810]">{SITE_CONFIG.rating} / 5</strong> ·{' '}
            {SITE_CONFIG.reviewCount} Vagaro reviews
          </span>
        </div>

        <h2 id="reviews-heading" className="sr-only">
          Customer Testimonials
        </h2>

        {/* Auto-Advancing Editorial Feature Quotation */}
        <div className="min-h-[240px] sm:min-h-[220px] flex flex-col justify-center">
          <figure key={featured.id} className="max-w-4xl mx-auto transition-opacity duration-500">
            <blockquote className="font-serif-display italic font-normal text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.28] text-[#1E1810]">
              “{featured.quote}”
            </blockquote>
            <figcaption className="mt-7 font-sans text-[15px] text-[#4B4F58]">
              <strong className="font-semibold text-[#1E1810]">{featured.author}</strong>
              <span aria-hidden="true" className="mx-2 text-[#1E1810]/25">·</span>
              <span>{featured.source}</span>
            </figcaption>
          </figure>
        </div>

        {/* Reviewer Pills + Previous/Next Controls (No Play Button) */}
        <div className="mt-10 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Choose a client testimonial">
            {REVIEWS.map((review, idx) => {
              const active = idx === featuredIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFeaturedIndex(idx)}
                  className={`px-4 py-2 rounded-full font-sans text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1E1810] text-[#FFFFFF] font-semibold'
                      : 'bg-[#F8F7F3] text-[#4B4F58] hover:text-[#1E1810]'
                  }`}
                >
                  {review.author}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[#1E1810]/20 flex items-center justify-center text-[#1E1810] hover:border-[#1E1810] hover:bg-[#1E1810] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[#1E1810]/20 flex items-center justify-center text-[#1E1810] hover:border-[#1E1810] hover:bg-[#1E1810] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1E1810]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <p className="font-sans text-[12.5px] text-[#62615C]">
            Individual client experiences reflect personal feedback and are not guaranteed medical
            outcomes.
          </p>
          <Button
            variant="link-dark"
            showArrow
            onClick={() =>
              onBook({
                label: 'Read More Reviews on Vagaro',
                category: 'reviews',
                targetUrl: SITE_CONFIG.vagaro.reviewsListing,
              })
            }
          >
            Read more reviews on Vagaro
          </Button>
        </div>
      </div>
    </section>
  );
}

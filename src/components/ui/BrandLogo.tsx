import { SITE_CONFIG } from '../../config/siteConfig';

interface BrandLogoProps {
  variant?: 'nav' | 'footer' | 'card';
  className?: string;
}

/**
 * Displays the official supplied Elite Muscleworx transparent gold logo
 * preserving its exact anatomical silhouette, serif typography, and proportions.
 */
export function BrandLogo({ variant = 'nav', className = '' }: BrandLogoProps) {
  const sizeClass =
    variant === 'nav'
      ? 'h-11 sm:h-12 md:h-[54px]'
      : variant === 'card'
        ? 'h-16 sm:h-[74px]'
        : 'h-20';

  if (SITE_CONFIG.logoSrc) {
    return (
      <img
        src={SITE_CONFIG.logoSrc}
        alt="Elite Muscleworx"
        width={300}
        height={154}
        referrerPolicy="no-referrer"
        className={`block w-auto object-contain select-none ${sizeClass} ${className}`}
      />
    );
  }

  return (
    <span className="font-serif-display text-lg tracking-[0.14em] text-[#F9C349] uppercase">
      Elite Muscleworx
    </span>
  );
}

import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

/**
 * Resilient image component enforcing Zero-Broken-Image Policy.
 * Renders a refined espresso/gold editorial fallback if an asset cannot load.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  objectPosition = 'object-center',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1E1810] text-[#F8F7F3]/80 border border-[#F9C349]/30 p-6 text-center ${className}`}
      >
        <div className="w-8 h-px bg-[#F9C349] mb-3" aria-hidden="true" />
        <span className="font-serif-display text-sm tracking-wide text-[#F9C349]">
          {fallbackLabel || 'Elite Muscleworx'}
        </span>
        <span className="mt-1 font-sans text-[11px] uppercase tracking-[0.12em] text-[#F8F7F3]/60">
          Photography Pending
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${objectPosition} ${className}`}
    />
  );
}

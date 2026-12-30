import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary-light' | 'secondary-dark' | 'link-dark' | 'link-light' | 'link-gold';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  showArrow?: boolean;
  fullWidth?: boolean;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  showArrow = false,
  fullWidth = false,
  className = '',
  external = false,
  ariaLabel,
}: ButtonProps) {
  const isLinkVariant = variant.startsWith('link-');

  const baseStyles = isLinkVariant
    ? 'group editorial-link font-sans font-medium text-[14.5px] tracking-[0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer pb-0.5'
    : 'group inline-flex items-center justify-center gap-2.5 font-sans font-semibold text-[14px] tracking-[0.01em] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer';

  const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary: 'h-[50px] px-7 rounded-full bg-[#F9C349] text-[#1E1810] hover:bg-[#FFB100]',
    'secondary-light':
      'h-[50px] px-7 rounded-full border border-[#1E1810]/28 text-[#1E1810] bg-transparent hover:border-[#1E1810] hover:bg-[#1E1810] hover:text-[#FFFFFF]',
    'secondary-dark':
      'h-[50px] px-7 rounded-full border border-[#FFFFFF]/35 text-[#FFFFFF] bg-[#1E1810]/25 backdrop-blur-sm hover:border-[#F9C349] hover:text-[#F9C349]',
    'link-dark': 'text-[#1E1810] hover:text-[#62615C]',
    'link-light': 'text-[#FFFFFF] hover:text-[#F9C349]',
    'link-gold': 'text-[#F9C349] hover:text-[#FFB100]',
  };

  const classes = `${baseStyles} ${variantStyles[variant]} ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}

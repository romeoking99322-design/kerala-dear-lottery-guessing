import React, { useId } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `kl_bg_${uid}`;
  const goldId = `kl_gold_${uid}`;

  const sizeClass =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
      ? 'w-12 h-12 sm:w-14 sm:h-14'
      : 'w-9 h-9';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${sizeClass} shrink-0 drop-shadow-xs ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#312e81" />
          <stop offset="55%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id={goldId} x1="34" y1="8" x2="56" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill={`url(#${bgId})`}
        stroke="#fbbf24"
        strokeWidth="2.5"
      />
      <rect
        x="5.5"
        y="5.5"
        width="53"
        height="53"
        rx="13"
        stroke="#ffffff"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {/* Bold KL Monogram */}
      <path
        d="M12.5 21H18.5V31.5L27.5 21H34.5L24.5 32.5L35 46H27.8L18.5 34.2V46H12.5V21Z"
        fill="#ffffff"
      />
      <path d="M36.5 27H42.3V40.8H51.5V46H36.5V27Z" fill="#ffffff" />
      {/* Shining Golden Star */}
      <path
        d="M47 9L49.4 15.2L56 15.8L50.9 20L52.5 26.5L47 22.9L41.5 26.5L43.1 20L38 15.8L44.6 15.2L47 9Z"
        fill={`url(#${goldId})`}
        stroke="#fef9c3"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="56" cy="10" r="1.6" fill="#fef08a" />
      <circle cx="35.5" cy="11.5" r="1.3" fill="#fde047" />
    </svg>
  );
}

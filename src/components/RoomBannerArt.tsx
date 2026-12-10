import React from 'react';
import type { RoomId } from '../types';

interface RoomBannerArtProps {
  roomId: RoomId;
}

/**
 * Crisp decorative SVG illustrations & emblems for each of the 4 room card banners:
 * - Kerala Lottery: Stylized coconut palm tree artwork + tropical emblem
 * - Dear Lottery 1 PM / 6 PM / 8 PM: Festive lucky star, sparks & draw emblem
 */
export function RoomBannerBackdrop({ roomId }: RoomBannerArtProps) {
  if (roomId === 'kerala') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Sun Halo */}
        <div className="absolute -left-6 -bottom-6 w-28 h-28 rounded-full bg-amber-300/15 blur-md" />
        {/* Stylish Coconut Palm Tree Silhouette (Left Side) */}
        <svg
          viewBox="0 0 120 120"
          className="absolute -left-2 -bottom-1 w-28 h-28 text-white/15"
          fill="currentColor"
        >
          {/* Curved Trunk */}
          <path d="M48 118 C46 92, 52 68, 62 46 L68 48 C59 70, 55 92, 57 118 Z" />
          {/* Coconuts */}
          <circle cx="62" cy="50" r="4" />
          <circle cx="68" cy="51" r="4" />
          <circle cx="65" cy="54" r="3.8" />
          {/* Lush Palm Fronds */}
          <path d="M64 46 C48 28, 28 30, 14 42 C30 37, 46 39, 62 48 Z" />
          <path d="M64 46 C44 18, 22 14, 10 22 C28 21, 46 29, 63 46 Z" />
          <path d="M65 45 C60 20, 74 8, 92 10 C77 16, 68 28, 66 46 Z" />
          <path d="M66 46 C84 26, 104 28, 116 40 C100 35, 84 37, 67 48 Z" />
          <path d="M66 48 C84 44, 100 54, 108 68 C94 58, 80 53, 66 50 Z" />
          <path d="M62 48 C46 50, 32 62, 26 76 C37 64, 49 56, 62 50 Z" />
        </svg>
        {/* Subtle Right Palm Accent */}
        <svg
          viewBox="0 0 80 80"
          className="absolute right-1 -bottom-2 w-16 h-16 text-amber-200/15"
          fill="currentColor"
        >
          <path d="M40 8 L45 28 L65 24 L48 38 L58 56 L40 44 L22 56 L32 38 L15 24 L35 28 Z" />
        </svg>
      </div>
    );
  }

  if (roomId === 'dear_1pm') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full bg-amber-300/20 blur-md" />
        {/* Midday Golden Star & Rays */}
        <svg
          viewBox="0 0 120 120"
          className="absolute -left-3 -bottom-2 w-26 h-26 text-amber-200/20"
          fill="currentColor"
        >
          <path d="M56 14 L65 40 L92 40 L70 56 L78 83 L56 67 L34 83 L42 56 L20 40 L47 40 Z" />
          <circle cx="96" cy="24" r="4" />
          <circle cx="22" cy="84" r="3" />
          <path d="M95 72 L98 80 L106 83 L98 86 L95 94 L92 86 L84 83 L92 80 Z" />
        </svg>
      </div>
    );
  }

  if (roomId === 'dear_6pm') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-amber-300/15 blur-md" />
        {/* Evening Lucky Starburst & Diamond Spark */}
        <svg
          viewBox="0 0 120 120"
          className="absolute -left-2 -bottom-2 w-26 h-26 text-white/15"
          fill="currentColor"
        >
          <path d="M52 16 L60 44 L88 52 L60 60 L52 88 L44 60 L16 52 L44 44 Z" />
          <path d="M90 20 L93 30 L103 33 L93 36 L90 46 L87 36 L77 33 L87 30 Z" />
          <circle cx="26" cy="84" r="3.5" />
          <circle cx="92" cy="82" r="2.5" />
        </svg>
      </div>
    );
  }

  // dear_8pm: Night Prime Crown-Star & Celebration Sparkles
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-4 -bottom-6 w-28 h-28 rounded-full bg-amber-300/15 blur-md" />
      <svg
        viewBox="0 0 120 120"
        className="absolute -left-2 -bottom-2 w-26 h-26 text-amber-200/20"
        fill="currentColor"
      >
        <path d="M54 18 L63 42 L89 42 L68 58 L76 84 L54 68 L32 84 L40 58 L19 42 L45 42 Z" />
        <path d="M94 22 L97 31 L106 34 L97 37 L94 46 L91 37 L82 34 L91 31 Z" />
        <path d="M22 18 L24 25 L31 27 L24 29 L22 36 L20 29 L13 27 L20 25 Z" />
      </svg>
    </div>
  );
}

/**
 * Crisp foreground emblem badge displayed right alongside / above each card's bold white banner title.
 */
export function RoomBannerBadgeIcon({ roomId }: RoomBannerArtProps) {
  if (roomId === 'kerala') {
    return (
      <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 flex items-center justify-center shrink-0 shadow-xs">
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
          {/* Trunk */}
          <path
            d="M16 32 C16 25, 18 19, 20 14"
            stroke="#FDE68A"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Coconuts */}
          <circle cx="18.5" cy="15.5" r="1.7" fill="#92400E" />
          <circle cx="21.5" cy="15.5" r="1.7" fill="#92400E" />
          {/* Lush Palm Fronds */}
          <path d="M20 13.5 C14 9, 8 10, 5 14 C10 12.5, 15 13, 19.5 14.5 Z" fill="#A7F3D0" />
          <path d="M20 13.5 C14 6, 8 6, 5 9 C10 8.5, 15 10, 19.5 13.5 Z" fill="#ECFDF5" />
          <path d="M20 13.5 C21 6, 26 5, 31 7 C27 8.5, 23 10.5, 20.5 13.5 Z" fill="#ECFDF5" />
          <path d="M20.5 13.5 C26 10, 31 12, 33 16 C29 14, 24.5 13.5, 20.5 14.5 Z" fill="#A7F3D0" />
          <path d="M20.5 14.5 C25 16, 28 19, 29 22 C26 19.5, 23 17, 20.5 15 Z" fill="#6EE7B7" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 flex items-center justify-center shrink-0 shadow-xs">
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        {/* Golden Lucky Star */}
        <path
          d="M18 5 L21.4 13.1 L30 13.8 L23.5 19.5 L25.5 28 L18 23.4 L10.5 28 L12.5 19.5 L6 13.8 L14.6 13.1 Z"
          fill="#FDE047"
          stroke="#FEF9C3"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Decorative Lucky Sparks */}
        <circle cx="29" cy="8" r="1.4" fill="#FFFFFF" />
        <circle cx="7" cy="9" r="1.2" fill="#FEF08A" />
      </svg>
    </div>
  );
}

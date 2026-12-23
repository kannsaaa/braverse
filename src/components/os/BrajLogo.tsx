"use client";

interface BrajLogoProps {
  className?: string;
  size?: number;
}

/**
 * Custom Braverse celestial emblem:
 * Pastel lavender, blush pink, and warm cream rounded squircle featuring
 * a ringed planet, delicate crescent orbit, and twinkling stars.
 */
export function BrajLogo({ className = "", size = 24 }: BrajLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Braverse Logo"
    >
      <defs>
        <linearGradient id="braverse-bg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d8c3fb" />
          <stop offset="52%" stopColor="#f7bfd6" />
          <stop offset="100%" stopColor="#fde6ce" />
        </linearGradient>
        <linearGradient id="braverse-planet" x1="20" y1="18" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffaf5" />
          <stop offset="60%" stopColor="#f5e7fc" />
          <stop offset="100%" stopColor="#e7c6f7" />
        </linearGradient>
      </defs>

      <rect x="3" y="3" width="58" height="58" rx="18" fill="url(#braverse-bg)" />
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="17"
        stroke="white"
        strokeOpacity="0.86"
        strokeWidth="2"
      />

      {/* Back planetary ring arc */}
      <path
        d="M12 39C14.5 31 24.5 23.5 36.5 20.8C44.8 19 50.8 20.4 52.2 24.5"
        stroke="#fffaf5"
        strokeOpacity="0.65"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Planet sphere */}
      <circle cx="32" cy="32" r="14" fill="url(#braverse-planet)" />
      {/* Soft crescent highlight */}
      <path
        d="M24 26.5C25.8 23.3 29.2 21.2 33 21.2C36 21.2 38.7 22.4 40.6 24.4"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />

      {/* Front planetary ring */}
      <path
        d="M52.2 24.5C53.6 29.2 44.5 37.8 32.2 41.2C21.5 44.2 12.8 43.2 11.8 38.8"
        stroke="#fffdf9"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Twinkling 4-point celestial stars */}
      <path
        d="M18 15L19.1 18L22.1 19.1L19.1 20.2L18 23.2L16.9 20.2L13.9 19.1L16.9 18L18 15Z"
        fill="#fffaf5"
      />
      <path
        d="M47 41L47.8 43.2L50 44L47.8 44.8L47 47L46.2 44.8L44 44L46.2 43.2L47 41Z"
        fill="#fffaf5"
      />
      <circle cx="48.5" cy="14.5" r="2" fill="#fffaf5" fillOpacity="0.9" />
      <circle cx="15" cy="48.5" r="1.7" fill="#fffaf5" fillOpacity="0.8" />
    </svg>
  );
}

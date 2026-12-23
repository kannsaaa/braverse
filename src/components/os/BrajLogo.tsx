"use client";

interface BrajLogoProps {
  className?: string;
  size?: number;
}

/**
 * Original geometric BrajOS monogram SVG.
 * Combines a rounded-squircle frame with a stylized angular "B" glyph.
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
      aria-label="BrajOS Logo"
    >
      <defs>
        <linearGradient id="braj-bg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="55%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id="braj-stroke" x1="20" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e9d5ff" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="58" height="58" rx="16" fill="url(#braj-bg)" />
      <rect
        x="3.75"
        y="3.75"
        width="56.5"
        height="56.5"
        rx="15.25"
        stroke="white"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      {/* Stylized minimal B */}
      <path
        d="M22 18H34.5C39.2 18 42.5 20.6 42.5 24.8C42.5 27.9 40.7 30.1 37.9 31.1C41.4 32 43.8 34.6 43.8 38.4C43.8 43.2 40.1 46 34.8 46H22V18Z"
        stroke="url(#braj-stroke)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 31.4H35.6"
        stroke="url(#braj-stroke)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="48.5" cy="17.5" r="2.75" fill="#c4b5fd" />
    </svg>
  );
}

"use client";

import type { AppId } from "@/types/os";

interface AppIconProps {
  appId: AppId;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_MAP = {
  sm: 30,
  md: 46,
  lg: 54,
  xl: 60,
};

/**
 * Custom illustrated pastel SVG icons for BrajOS — Dreamscape Edition.
 */
export function AppIcon({ appId, size = "lg", className = "" }: AppIconProps) {
  const px = SIZE_MAP[size];

  const renderSvg = () => {
    switch (appId) {
      case "about":
        // Cute polaroid portrait frame with blush heart & sparkle
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="6" y="7" width="52" height="50" rx="15" fill="#fce8f1" stroke="#fff" strokeWidth="2.5" />
            <rect x="13" y="13" width="38" height="30" rx="9" fill="#d9c6fb" />
            {/* Little sky cloud */}
            <circle cx="22" cy="21" r="4" fill="#fffaf5" fillOpacity="0.85" />
            <circle cx="27" cy="20" r="5" fill="#fffaf5" fillOpacity="0.85" />
            <circle cx="31" cy="22" r="3.2" fill="#fffaf5" fillOpacity="0.85" />
            {/* Minimal friendly bust silhouette */}
            <circle cx="32" cy="27" r="6.5" fill="#fff6ef" />
            <path d="M20.5 43C22 36.8 26.8 34 32 34C37.2 34 42 36.8 43.5 43" fill="#fff6ef" />
            {/* Tiny blush heart sticker */}
            <path
              d="M46.5 46C46.5 44.3 48.8 43.8 49.5 45.4C50.2 43.8 52.5 44.3 52.5 46C52.5 48 49.5 49.8 49.5 49.8C49.5 49.8 46.5 48 46.5 46Z"
              fill="#f395b8"
            />
            <rect x="20" y="47.5" width="18" height="3" rx="1.5" fill="#b79dd9" fillOpacity="0.65" />
            {/* Sparkle */}
            <path d="M13 10L14 12.6L16.6 13.6L14 14.6L13 17.2L12 14.6L9.4 13.6L12 12.6L13 10Z" fill="#fff" />
          </svg>
        );

      case "projects":
        // Cute pastel lavender macOS folder peeking with colorful papers
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <path
              d="M8 20C8 15.6 11.6 12 16 12H25.5C27.8 12 29.8 13.2 31 15.2L32.8 18H48C52.4 18 56 21.6 56 26V45C56 49.4 52.4 53 48 53H16C11.6 53 8 49.4 8 45V20Z"
              fill="#b89cf2"
              stroke="#fff"
              strokeWidth="2"
            />
            {/* Peeking pastel note cards */}
            <rect x="16" y="19" width="21" height="16" rx="4" transform="rotate(-6 16 19)" fill="#fff7ec" />
            <rect x="27" y="20" width="21" height="16" rx="4" transform="rotate(5 27 20)" fill="#fde1ec" />
            {/* Front pocket */}
            <path
              d="M7 29C7 25.1 10.1 22 14 22H50C53.9 22 57 25.1 57 29V45C57 49.4 53.4 53 49 53H15C10.6 53 7 49.4 7 45V29Z"
              fill="#d5c2fc"
              stroke="#fff"
              strokeWidth="2"
            />
            <path d="M12 27H52" stroke="#fff" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
            {/* Little 4-point star emblem */}
            <path d="M32 31L33.9 35.6L38.5 37.5L33.9 39.4L32 44L30.1 39.4L25.5 37.5L30.1 35.6L32 31Z" fill="#fffaf5" />
          </svg>
        );

      case "experience":
        // Soft peach-cream satchel briefcase with daisy pin
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <path d="M23 18V14.5C23 12 25 10 27.5 10H36.5C39 10 41 12 41 14.5V18" stroke="#c78e70" strokeWidth="4" strokeLinecap="round" />
            <rect x="7" y="18" width="50" height="36" rx="13" fill="#fcd5b5" stroke="#fff" strokeWidth="2.5" />
            <path d="M7 31C18 37.5 46 37.5 57 31V28C57 22.5 52.5 18 47 18H17C11.5 18 7 22.5 7 28V31Z" fill="#ffe7d2" />
            {/* Clasp */}
            <rect x="27" y="31" width="10" height="9" rx="3.5" fill="#fff9f2" stroke="#d59a7b" strokeWidth="1.5" />
            <circle cx="32" cy="35.5" r="1.8" fill="#d59a7b" />
            {/* Cute daisy pin */}
            <circle cx="47" cy="26" r="2.2" fill="#fff" />
            <circle cx="44" cy="26" r="2" fill="#fff" />
            <circle cx="50" cy="26" r="2" fill="#fff" />
            <circle cx="47" cy="23" r="2" fill="#fff" />
            <circle cx="47" cy="29" r="2" fill="#fff" />
            <circle cx="47" cy="26" r="2" fill="#f9bf7d" />
          </svg>
        );

      case "skills":
        // Whimsical pastel magic crystal / toolkit prism with orbiting stars
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="7" y="7" width="50" height="50" rx="16" fill="#ebe0fc" stroke="#fff" strokeWidth="2.5" />
            {/* Soft aura */}
            <circle cx="32" cy="33" r="16" fill="#fff7fb" fillOpacity="0.6" />
            {/* Crystal diamond */}
            <path d="M32 14L46 28L32 50L18 28L32 14Z" fill="#b79bf4" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M32 14L39 28L32 50L25 28L32 14Z" fill="#e1d3fc" fillOpacity="0.85" />
            <path d="M18 28H46" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.6" />
            {/* Tiny stars */}
            <path d="M16 17L17 19.6L19.6 20.6L17 21.6L16 24.2L15 21.6L12.4 20.6L15 19.6L16 17Z" fill="#f5a1c1" />
            <path d="M49 38L50 40.2L52.2 41.2L50 42.2L49 44.4L48 42.2L45.8 41.2L48 40.2L49 38Z" fill="#f7c08e" />
          </svg>
        );

      case "certifications":
        // Scalloped cream diploma seal with blush & lavender ribbons
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            {/* Ribbons */}
            <path d="M24 37L19 56L27 51L31 56L32 41" fill="#f7b6cf" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M40 37L45 56L37 51L33 56L32 41" fill="#c4aef7" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            {/* Scalloped seal */}
            <circle cx="32" cy="26" r="18" fill="#fff4e6" stroke="#fff" strokeWidth="2.5" />
            <circle cx="32" cy="26" r="13" fill="#fcd8ba" />
            <circle cx="32" cy="26" r="9.5" fill="#fffaf4" />
            {/* Star emblem */}
            <path
              d="M32 19L34.1 23.3L38.9 24L35.4 27.3L36.2 32L32 29.8L27.8 32L28.6 27.3L25.1 24L29.9 23.3L32 19Z"
              fill="#e4a472"
            />
          </svg>
        );

      case "resume":
        // Cream stationery document with folded blush corner & star stamp
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <path
              d="M14 11C14 8.2 16.2 6 19 6H38L50 18V51C50 53.8 47.8 56 45 56H19C16.2 56 14 53.8 14 51V11Z"
              fill="#fffaf4"
              stroke="#e6daf5"
              strokeWidth="2"
            />
            <path d="M38 6V14C38 16.2 39.8 18 42 18H50L38 6Z" fill="#f7c4d8" />
            {/* Lines */}
            <rect x="21" y="24" width="16" height="3.5" rx="1.75" fill="#b79bf4" />
            <rect x="21" y="32" width="22" height="2.8" rx="1.4" fill="#dfd2f4" />
            <rect x="21" y="38.5" width="19" height="2.8" rx="1.4" fill="#dfd2f4" />
            <rect x="21" y="45" width="13" height="2.8" rx="1.4" fill="#f5c6d8" />
            {/* Stamp */}
            <circle cx="41" cy="46.5" r="5" fill="#fde0c7" />
            <path d="M41 43.2L42 45.4L44.2 46.5L42 47.6L41 49.8L40 47.6L37.8 46.5L40 45.4L41 43.2Z" fill="#fff" />
          </svg>
        );

      case "terminal":
        // Cute dreamy retro pastel CRT mini monitor
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="6" y="10" width="52" height="40" rx="12" fill="#e5d9fa" stroke="#fff" strokeWidth="2.5" />
            <rect x="11" y="15" width="42" height="30" rx="7" fill="#35294c" />
            {/* Prompt glyphs */}
            <path d="M18 25L23.5 29.5L18 34" stroke="#f7b6cf" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="27" y="32" width="10" height="3" rx="1.5" fill="#b7f0d7" />
            {/* Tiny screen shine */}
            <path d="M14 19H24" stroke="#fff" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
            {/* Stand */}
            <path d="M25 50H39L42 56H22L25 50Z" fill="#cbb7f0" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            {/* Tiny status dot */}
            <circle cx="46" cy="47.5" r="1.7" fill="#8be0be" />
          </svg>
        );

      case "contact":
        // Cream love-letter envelope with pastel blush heart wax seal
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="7" y="14" width="50" height="36" rx="11" fill="#fff8f0" stroke="#fff" strokeWidth="2.5" />
            <path d="M10 19L32 35L54 19" fill="#fde3ee" stroke="#f0c1d5" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M10 46L25 32M54 46L39 32" stroke="#eadbf5" strokeWidth="1.6" strokeLinecap="round" />
            {/* Wax seal heart */}
            <circle cx="32" cy="34" r="9.5" fill="#f7aec9" stroke="#fff" strokeWidth="2" />
            <path
              d="M27.7 32.8C27.7 30.8 30.7 30.1 32 32.2C33.3 30.1 36.3 30.8 36.3 32.8C36.3 35.6 32 38.4 32 38.4C32 38.4 27.7 35.6 27.7 32.8Z"
              fill="#fff9fb"
            />
          </svg>
        );

      case "trash":
        // Cute translucent frosted pastel bin with peeking paper & daisy
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            {/* Peeking crumpled note */}
            <path d="M21 15L28 11L35 16L29 22L21 19V15Z" fill="#fff7ec" stroke="#e4d8f2" strokeWidth="1.5" />
            <path d="M32 18L40 12L46 18L40 24L32 18Z" fill="#fce1ec" stroke="#f0c6d8" strokeWidth="1.5" />
            {/* Bin body */}
            <path d="M15 22H49L45.5 52C45.1 54.6 42.9 56.5 40.3 56.5H23.7C21.1 56.5 18.9 54.6 18.5 52L15 22Z" fill="#dfd6f0" stroke="#fff" strokeWidth="2" />
            <rect x="13" y="18.5" width="38" height="6" rx="3" fill="#eee8f9" stroke="#fff" strokeWidth="1.8" />
            {/* Ribs */}
            <path d="M25 29V49M32 29V49M39 29V49" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );

      case "settings":
        // Soft lavender blossom dial
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="7" y="7" width="50" height="50" rx="16" fill="#ece1fa" stroke="#fff" strokeWidth="2.5" />
            <circle cx="32" cy="19" r="7" fill="#c7b2f5" />
            <circle cx="32" cy="45" r="7" fill="#c7b2f5" />
            <circle cx="19" cy="32" r="7" fill="#f7c2d6" />
            <circle cx="45" cy="32" r="7" fill="#f7c2d6" />
            <circle cx="23" cy="23" r="6" fill="#fde0c7" />
            <circle cx="41" cy="41" r="6" fill="#fde0c7" />
            <circle cx="41" cy="23" r="6" fill="#b9d7f9" />
            <circle cx="23" cy="41" r="6" fill="#b9d7f9" />
            <circle cx="32" cy="32" r="9.5" fill="#fffaf5" stroke="#fff" strokeWidth="2" />
            <circle cx="32" cy="32" r="4" fill="#a78de6" />
          </svg>
        );

      case "about-os":
        // Cloud + crescent moon badge
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="7" y="7" width="50" height="50" rx="16" fill="#f9e3f0" stroke="#fff" strokeWidth="2.5" />
            <path d="M38 16C31.5 16 26.5 21 26.5 27.5C26.5 34 31.5 39 38 39C41.2 39 44.1 37.7 46.2 35.6C44.5 36.2 42.6 36.5 40.7 36.3C34.8 35.7 30.8 30.3 31.4 24.4C31.9 19.9 34.9 16.9 38 16Z" fill="#fcd6b6" />
            <circle cx="24" cy="39" r="7.5" fill="#fffaf5" />
            <circle cx="33" cy="36" r="9.5" fill="#fffaf5" />
            <circle cx="42" cy="40" r="6.5" fill="#fffaf5" />
            <rect x="23" y="38" width="20" height="9" rx="4.5" fill="#fffaf5" />
          </svg>
        );

      case "universe":
        // Ringed pastel planet & stars
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="7" y="7" width="50" height="50" rx="16" fill="#e6dafc" stroke="#fff" strokeWidth="2.5" />
            <path d="M13 38C15.5 31.5 25 25 36 22.8C43.5 21.3 49.5 22.5 51 26.2" stroke="#fffaf5" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="32" cy="32" r="12.5" fill="#f7c2d6" stroke="#fff" strokeWidth="1.5" />
            <path d="M51 26.2C52.4 30.4 44.2 37.8 32.5 40.8C22.4 43.4 14.2 42.2 13 38" stroke="#fffdf9" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M18 16L19 18.8L21.8 19.8L19 20.8L18 23.6L17 20.8L14.2 19.8L17 18.8L18 16Z" fill="#fffaf5" />
            <circle cx="47" cy="44" r="2.2" fill="#fde0c7" />
          </svg>
        );

      case "desk":
        // Cozy cream desk with mini pastel laptop & lamp
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="7" y="7" width="50" height="50" rx="16" fill="#fdeee3" stroke="#fff" strokeWidth="2.5" />
            <rect x="13" y="38" width="38" height="6" rx="3" fill="#e3be9e" stroke="#fff" strokeWidth="1.5" />
            <rect x="17" y="44" width="4" height="8" rx="2" fill="#d3a884" />
            <rect x="43" y="44" width="4" height="8" rx="2" fill="#d3a884" />
            {/* Mini laptop */}
            <rect x="19" y="24" width="18" height="13" rx="3" fill="#d7c3fb" stroke="#fff" strokeWidth="1.5" />
            <rect x="16" y="36" width="24" height="3" rx="1.5" fill="#fffaf5" />
            {/* Cute mug */}
            <rect x="41" y="30" width="8" height="8" rx="2.5" fill="#f7b6cf" stroke="#fff" strokeWidth="1.2" />
            {/* Tiny wall star */}
            <path d="M46 16L47 18.5L49.5 19.5L47 20.5L46 23L45 20.5L42.5 19.5L45 18.5L46 16Z" fill="#c7a9f2" />
          </svg>
        );

      case "journey":
        // Winding constellation / milestone path
        return (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
            <rect x="7" y="7" width="50" height="50" rx="16" fill="#f3e6fb" stroke="#fff" strokeWidth="2.5" />
            <path d="M18 46C24 44 23 32 32 31C41 30 40 20 46 18" stroke="#b99cf0" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="3 4" />
            <circle cx="18" cy="46" r="5" fill="#f7b6cf" stroke="#fff" strokeWidth="1.8" />
            <circle cx="32" cy="31" r="5.5" fill="#fcd5b5" stroke="#fff" strokeWidth="1.8" />
            <circle cx="46" cy="18" r="6" fill="#a8e2cc" stroke="#fff" strokeWidth="1.8" />
            <path d="M46 15L47 17.2L49.2 18.2L47 19.2L46 21.4L45 19.2L42.8 18.2L45 17.2L46 15Z" fill="#fffaf5" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center drop-shadow-[0_10px_18px_rgba(88,60,128,0.22)] ${className}`}
      style={{ width: px, height: px }}
    >
      {renderSvg()}
    </div>
  );
}

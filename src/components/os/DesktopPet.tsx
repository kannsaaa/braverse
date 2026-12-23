"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EyeOff } from "lucide-react";

interface DesktopPetProps {
  visible: boolean;
  reducedMotion?: boolean;
  onHide: () => void;
}

const PET_LINES = [
  "Hi! I'm Mochi — welcome to Braverse ✦",
  "Have you clicked the planets in Universe?",
  "Psst... type 'secret' in the Terminal!",
  "5 tiny stars are hiding around here ♡",
  "Powered by chai & curiosity.",
  "Peek inside Personal Desk for fun objects!",
];

export function DesktopPet({ visible, reducedMotion = false, onHide }: DesktopPetProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [offsetX, setOffsetX] = useState(0);
  const [bouncing, setBouncing] = useState(false);

  // Gentle wandering along the lower right area above the dock
  useEffect(() => {
    if (!visible || reducedMotion) {
      setOffsetX(0);
      return;
    }
    const wander = () => {
      setOffsetX((prev) => {
        const choices = [-140, -70, 0, 20];
        const next = choices[Math.floor(Math.random() * choices.length)];
        return next === prev ? 0 : next;
      });
    };
    const timer = window.setInterval(wander, 7000);
    return () => window.clearInterval(timer);
  }, [visible, reducedMotion]);

  // Occasionally say a playful line
  useEffect(() => {
    if (!visible) return;
    const hideTimer = showBubble
      ? window.setTimeout(() => setShowBubble(false), 4500)
      : undefined;
    return () => {
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, [showBubble, lineIndex, visible]);

  const handlePetClick = () => {
    setLineIndex((prev) => (prev + 1) % PET_LINES.length);
    setShowBubble(true);
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 450);
  };

  if (!visible) return null;

  return (
    <motion.div
      animate={{ x: offsetX }}
      transition={{ duration: 2.8, ease: "easeInOut" }}
      className="fixed right-8 bottom-24 z-[3500] flex flex-col items-end select-none"
    >
      {/* Speech Bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            className="relative mb-2 max-w-[205px] rounded-2xl border border-white/95 bg-[#fffafd]/92 px-3 py-2 text-[11px] font-medium text-[#46365e] shadow-[0_12px_28px_-10px_rgba(88,60,128,0.28)] backdrop-blur-md"
          >
            {PET_LINES[lineIndex]}
            <span className="absolute right-6 -bottom-1.5 h-3 w-3 rotate-45 border-r border-b border-white/95 bg-[#fffafd]/92" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pet + hover hide button */}
      <div className="group relative flex items-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onHide();
          }}
          title="Hide Mochi"
          aria-label="Hide desktop pet"
          className="mr-1 rounded-full border border-white/90 bg-white/85 p-1 text-[#7e6a99] opacity-0 shadow-sm transition group-hover:opacity-100 hover:bg-white hover:text-[#2e2240]"
        >
          <EyeOff className="h-3 w-3" />
        </button>

        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePetClick();
          }}
          animate={
            bouncing
              ? { y: [0, -14, 0], scale: [1, 1.12, 1] }
              : reducedMotion
                ? undefined
                : { y: [0, -5, 0] }
          }
          transition={
            bouncing
              ? { duration: 0.42 }
              : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          }
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Click Mochi the desktop pet"
          className="cursor-pointer focus:outline-none"
        >
          <svg
            width="64"
            height="58"
            viewBox="0 0 72 64"
            fill="none"
            className="drop-shadow-[0_10px_18px_rgba(88,60,128,0.24)]"
          >
            {/* Tiny lavender star sprout */}
            <path d="M36 16V9" stroke="#b89cf7" strokeWidth="2.4" strokeLinecap="round" />
            <path
              d="M36 2L38 6.5L42.5 8.5L38 10.5L36 15L34 10.5L29.5 8.5L34 6.5L36 2Z"
              fill="#ffe49e"
              stroke="#fffaf0"
              strokeWidth="1"
            />
            {/* Cloud-sprite body */}
            <ellipse cx="36" cy="39" rx="26" ry="20" fill="#fffaf6" stroke="#e8dcf8" strokeWidth="2" />
            <circle cx="20" cy="38" r="10" fill="#fffaf6" />
            <circle cx="52" cy="38" r="10" fill="#fffaf6" />
            {/* Rosy cheeks */}
            <ellipse cx="22" cy="41" rx="4.5" ry="2.8" fill="#f9bdd6" fillOpacity="0.85" />
            <ellipse cx="50" cy="41" rx="4.5" ry="2.8" fill="#f9bdd6" fillOpacity="0.85" />
            {/* Cute eyes */}
            <circle cx="27.5" cy="35.5" r="2.7" fill="#463560" />
            <circle cx="44.5" cy="35.5" r="2.7" fill="#463560" />
            <circle cx="28.3" cy="34.6" r="0.9" fill="#ffffff" />
            <circle cx="45.3" cy="34.6" r="0.9" fill="#ffffff" />
            {/* Gentle smile */}
            <path
              d="M32.5 40.5C34 42.5 38 42.5 39.5 40.5"
              stroke="#5c477a"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
}

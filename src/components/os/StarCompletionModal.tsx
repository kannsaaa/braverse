"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Sparkles, X } from "lucide-react";

interface StarCompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReset: () => void;
}

export function StarCompletionModal({ isOpen, onClose, onReset }: StarCompletionModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[8000] flex items-center justify-center bg-[#362452]/38 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-sm flex-col items-center gap-4 overflow-hidden rounded-[28px] border border-white/95 bg-gradient-to-b from-[#fffaf5] via-[#fdf0f8] to-[#efe6fd] p-7 text-center text-[#2e2240] shadow-[0_32px_72px_-16px_rgba(88,60,128,0.38)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close celebration"
              className="absolute top-4 right-4 rounded-full p-1.5 text-[#85729e] transition hover:bg-white/80 hover:text-[#2e2240]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Floating celebratory stars */}
            <div className="relative flex h-20 w-full items-center justify-center">
              {[
                { x: -58, y: 10, s: 0.75, d: 0 },
                { x: -30, y: -14, s: 0.9, d: 0.15 },
                { x: 0, y: -4, s: 1.45, d: 0.05 },
                { x: 32, y: -14, s: 0.9, d: 0.2 },
                { x: 60, y: 10, s: 0.75, d: 0.1 },
              ].map((st, idx) => (
                <motion.svg
                  key={idx}
                  width={34 * st.s}
                  height={34 * st.s}
                  viewBox="0 0 28 28"
                  fill="none"
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: [0, 10, -8, 0], y: [st.y, st.y - 6, st.y] }}
                  transition={{
                    scale: { delay: st.d, type: "spring", stiffness: 320 },
                    rotate: { delay: st.d + 0.2, duration: 3, repeat: Infinity },
                    y: { delay: st.d, duration: 2.6, repeat: Infinity },
                  }}
                  className="absolute drop-shadow-[0_0_12px_rgba(255,214,120,0.85)]"
                  style={{ transform: `translate(${st.x}px, ${st.y}px)` }}
                >
                  <path
                    d="M14 2L17.1 10.4L26 14L17.1 17.6L14 26L10.9 17.6L2 14L10.9 10.4L14 2Z"
                    fill="#ffe08d"
                    stroke="#fffaf2"
                    strokeWidth="1.4"
                  />
                </motion.svg>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#8a68cf] uppercase">
                <Sparkles className="h-3 w-3" />
                5 / 5 Stars Collected
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#2e2240]">
                You lit up Braverse!
              </h2>
              <p className="text-xs leading-relaxed text-[#64527e]">
                Thanks for exploring every little corner of my universe — from the planets and desk
                to the retro terminal and trash bin.
              </p>
            </div>

            <div className="flex w-full items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-gradient-to-r from-[#a68aef] to-[#ee9ec1] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                Keep Exploring
              </button>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e3d5f5] bg-white/85 px-4 py-2 text-xs font-semibold text-[#5b4778] transition hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Hide Again
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

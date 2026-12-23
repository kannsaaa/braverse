"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BrajLogo } from "./BrajLogo";
import { OWNER_CONFIG } from "@/data/portfolio";

interface BootScreenProps {
  onComplete: () => void;
}

export function BootScreen({ onComplete }: BootScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1800;
    let rafId = 0;
    let finished = false;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        window.setTimeout(onComplete, 220);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!finished) {
          finished = true;
          onComplete();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#ede0fa] via-[#f9dfeb] to-[#fff5e9] text-[#2e2240] select-none"
      role="status"
      aria-label="Starting Braverse"
    >
      {/* Decorative clouds */}
      <svg
        className="pointer-events-none absolute top-[18%] left-[12%] w-44 opacity-85 animate-[dream-drift_14s_ease-in-out_infinite]"
        viewBox="0 0 200 90"
        fill="none"
      >
        <path
          d="M36 74H164C181 74 193 62 193 47C193 33 182 22 168 21C163 9 151 2 137 2C125 2 114 8 108 17C103 14 97 12 90 12C73 12 59 25 57 42C55 41 52 41 50 41C31 41 16 55 16 74H36Z"
          fill="#fffaf6"
        />
      </svg>
      <svg
        className="pointer-events-none absolute right-[12%] bottom-[22%] w-48 opacity-80 animate-[dream-drift-reverse_16s_ease-in-out_infinite]"
        viewBox="0 0 200 90"
        fill="none"
      >
        <path
          d="M36 74H164C181 74 193 62 193 47C193 33 182 22 168 21C163 9 151 2 137 2C125 2 114 8 108 17C103 14 97 12 90 12C73 12 59 25 57 42C55 41 52 41 50 41C31 41 16 55 16 74H36Z"
          fill="#fffaf6"
        />
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-5"
      >
        <div className="relative">
          <div className="absolute -inset-4 rounded-full bg-white/60 blur-2xl" />
          <BrajLogo size={88} className="relative drop-shadow-[0_14px_28px_rgba(127,98,201,0.28)]" />
        </div>

        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#2e2240]">
            {OWNER_CONFIG.osName}
          </h1>
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#7f62c9] uppercase">
            {OWNER_CONFIG.osEdition}
          </p>
        </div>

        <div className="flex w-60 flex-col items-center gap-2 pt-2">
          <div className="h-2.5 w-full overflow-hidden rounded-full border border-white/90 bg-white/60 p-0.5 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#b89cf7] via-[#f4a9c6] to-[#f8c79d] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex w-full items-center justify-between px-0.5 text-[11px] font-medium text-[#6f5e88]">
            <span>Starting Braverse...</span>
            <span className="font-mono text-[#8b74a8]">{progress}%</span>
          </div>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-10 z-10 rounded-full border border-white/90 bg-white/65 px-5 py-1.5 text-xs font-medium text-[#54456c] shadow-[0_8px_20px_-8px_rgba(116,87,168,0.3)] backdrop-blur-md transition hover:bg-white hover:text-[#2e2240] focus:outline-none focus:ring-2 focus:ring-[#b89cf7]"
      >
        Skip boot ✦
      </button>
    </motion.div>
  );
}

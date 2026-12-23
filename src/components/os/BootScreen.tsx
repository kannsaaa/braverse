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
    const duration = 1800; // fast & smooth, never delays unnecessarily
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
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#060609] text-white select-none"
      role="status"
      aria-label="Starting BrajOS"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-violet-600/20 blur-2xl" />
          <BrajLogo size={76} className="relative drop-shadow-[0_10px_28px_rgba(124,58,237,0.45)]" />
        </div>

        <div className="flex flex-col items-center gap-1.5 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            {OWNER_CONFIG.osName}
          </h1>
          <p className="text-xs font-medium tracking-[0.18em] text-violet-300/75 uppercase">
            {OWNER_CONFIG.osEdition}
          </p>
        </div>

        <div className="flex w-56 flex-col items-center gap-2.5 pt-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-fuchsia-400 transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex w-full items-center justify-between text-[11px] text-zinc-400">
            <span>Starting BrajOS...</span>
            <span className="font-mono text-zinc-500">{progress}%</span>
          </div>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-10 z-10 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md transition hover:border-violet-400/40 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/60"
      >
        Skip boot
      </button>
    </motion.div>
  );
}

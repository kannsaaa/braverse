"use client";

import { OWNER_CONFIG } from "@/data/portfolio";
import { BrajLogo } from "@/components/os/BrajLogo";

export function AboutOSApp() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 overflow-y-auto bg-gradient-to-b from-[#fffaf5]/60 to-[#f7ecfc]/60 p-6 text-center text-[#2e2240]">
      <div className="relative">
        <div className="absolute -inset-3 rounded-full bg-[#e9d8fd]/70 blur-xl" />
        <BrajLogo size={82} className="relative drop-shadow-[0_12px_24px_rgba(127,98,201,0.24)]" />
      </div>

      <div className="space-y-1">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#2e2240]">
          {OWNER_CONFIG.osName}
        </h2>
        <p className="text-xs font-medium tracking-[0.18em] text-[#8468c8] uppercase">
          {OWNER_CONFIG.osEdition} · v{OWNER_CONFIG.osVersion}
        </p>
      </div>

      <div className="w-full max-w-xs space-y-2 rounded-2xl border border-white/95 bg-white/75 p-4 text-left text-xs shadow-[0_10px_28px_-14px_rgba(88,60,128,0.2)]">
        <div className="flex justify-between gap-3 border-b border-[#f0e5f9] pb-1.5">
          <span className="text-[#85729e]">Creator</span>
          <span className="font-semibold text-[#2e2240]">{OWNER_CONFIG.name}</span>
        </div>
        <div className="flex justify-between gap-3 border-b border-[#f0e5f9] pb-1.5">
          <span className="text-[#85729e]">Location</span>
          <span className="font-medium text-[#2e2240]">Jaipur, India</span>
        </div>
        <div className="flex justify-between gap-3 border-b border-[#f0e5f9] pb-1.5">
          <span className="text-[#85729e]">Engine</span>
          <span className="font-medium text-[#2e2240]">Next.js · Framer Motion</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-[#85729e]">Mood</span>
          <span className="font-medium text-[#7f62c9]">Lavender & clouds ✦</span>
        </div>
      </div>

      <p className="max-w-xs text-[11px] leading-relaxed text-[#7c6a96]">
        A personal browser-based operating system designed to feel warm, playful, and thoughtfully
        crafted.
      </p>
    </div>
  );
}

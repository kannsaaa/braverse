"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, GraduationCap, MapPin, Sparkles, Terminal } from "lucide-react";
import { OWNER_CONFIG } from "@/data/portfolio";
import type { AppId } from "@/types/os";

interface AboutAppProps {
  onOpenApp: (id: AppId) => void;
}

export function AboutApp({ onOpenApp }: AboutAppProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex h-full min-h-0 flex-col gap-5 overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#fffaf6]/50 via-[#fef5fa]/50 to-[#f5edfc]/50 p-4 pb-8 text-[#2e2240] sm:p-5 sm:pb-6 md:p-6">
      {/* Polaroid-inspired profile hero */}
      <div className="relative flex shrink-0 flex-col gap-5 rounded-3xl border border-white/95 bg-white/80 p-5 shadow-[0_14px_34px_-16px_rgba(88,60,128,0.2)] sm:flex-row sm:items-center sm:gap-6">
        {/* Decorative soft corner sparkle */}
        <span className="pointer-events-none absolute top-4 right-5 text-sm text-[#e7a5c2]">✦</span>

        {/* Polaroid frame */}
        <motion.div
          whileHover={{ rotate: 0, scale: 1.03 }}
          initial={{ rotate: -2 }}
          className="relative mx-auto w-32 shrink-0 rounded-2xl border border-[#efe4f5] bg-[#fffdf9] p-2 pb-3.5 shadow-[0_12px_24px_-10px_rgba(88,60,128,0.24)] sm:mx-0 sm:w-32 md:w-36"
        >
          <div className="relative aspect-[1001/1122] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#e7dafc] to-[#fce1ee]">
            {!imgError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={OWNER_CONFIG.profilePhotoPath}
                alt={OWNER_CONFIG.name}
                className="h-full w-full object-cover object-top"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xl font-bold text-[#6e52b0]">
                BC
              </div>
            )}
          </div>
          <p className="mt-1.5 text-center font-serif text-[10px] text-[#7d689d]">
            {OWNER_CONFIG.shortName} ♡
          </p>
        </motion.div>

        <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <h2 className="font-serif text-xl font-semibold tracking-tight text-[#2e2240] sm:text-2xl">
              {OWNER_CONFIG.name}
            </h2>
            <span className="rounded-full border border-[#e3d2fb] bg-[#f3ecfe] px-2.5 py-0.5 text-[11px] font-semibold text-[#795dc4]">
              @{OWNER_CONFIG.handle}
            </span>
          </div>
          <p className="text-sm font-medium text-[#5a4a73]">{OWNER_CONFIG.role}</p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5 text-xs text-[#7c6a96] sm:justify-start sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1f7] px-2.5 py-1">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#d97ba4]" />
              {OWNER_CONFIG.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4eefe] px-2.5 py-1">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#8a6dd1]" />
              JECRC University · 2023–2027
            </span>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <section className="shrink-0 space-y-2 rounded-3xl border border-white/95 bg-white/75 p-5 shadow-[0_10px_26px_-16px_rgba(88,60,128,0.16)]">
        <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#8b6fd9] uppercase">
          Hello there ✦
        </h3>
        <p className="text-sm leading-relaxed text-[#46375e] sm:text-[15px]">{OWNER_CONFIG.intro}</p>
      </section>

      {/* Education Timeline */}
      <section className="shrink-0 space-y-3 rounded-3xl border border-white/95 bg-white/75 p-5 shadow-[0_10px_26px_-16px_rgba(88,60,128,0.16)]">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-[#8b6fd9]" />
          <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#8b6fd9] uppercase">
            Education
          </h3>
        </div>

        <div className="relative space-y-4 pl-6">
          <div className="absolute top-2 bottom-2 left-[8px] w-[2px] rounded-full bg-gradient-to-b from-[#cbb6f8] to-[#f7d0e0]" />
          {OWNER_CONFIG.education.map((edu) => (
            <div key={edu.degree} className="relative">
              <span className="absolute top-1.5 -left-6 h-4 w-4 rounded-full border-2 border-white bg-gradient-to-br from-[#b89cf7] to-[#f4a9c6] shadow-sm" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-[#2e2240]">{edu.degree}</h4>
                <span className="rounded-full bg-[#f4eefe] px-3 py-0.5 text-[11px] font-semibold text-[#7557be]">
                  {edu.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-[#564670]">{edu.institution}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-[#f5c7da] bg-[#fdf0f6] px-2.5 py-0.5 font-semibold text-[#b35c82]">
                  {edu.detail}
                </span>
                <span className="text-[#7e6a99]">{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Current Interests */}
      <section className="shrink-0 space-y-3 rounded-3xl border border-white/95 bg-white/75 p-5 shadow-[0_10px_26px_-16px_rgba(88,60,128,0.16)]">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#d886a9]" />
          <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#b46489] uppercase">
            Currently Exploring
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {OWNER_CONFIG.interests.map((interest, idx) => (
            <span
              key={interest}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition hover:-translate-y-0.5 ${
                idx % 3 === 0
                  ? "border-[#dfd1fa] bg-[#f4eefe] text-[#60469e]"
                  : idx % 3 === 1
                    ? "border-[#f8cfe0] bg-[#fef0f6] text-[#9b4c6f]"
                    : "border-[#f8d8bc] bg-[#fff5eb] text-[#9c633b]"
              }`}
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      {/* Actions */}
      <div className="flex shrink-0 flex-wrap items-center gap-3 pb-1">
        <button
          type="button"
          onClick={() => onOpenApp("resume")}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9e80e6] to-[#ed9cbe] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(127,98,201,0.55)] transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#b89cf7]"
        >
          <Download className="h-4 w-4" />
          Download Resume
        </button>
        <button
          type="button"
          onClick={() => onOpenApp("terminal")}
          className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#544073] shadow-sm transition hover:bg-white"
        >
          <Terminal className="h-4 w-4 text-[#8b6fd9]" />
          Open Terminal
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Download, GraduationCap, MapPin, Sparkles, Terminal } from "lucide-react";
import { OWNER_CONFIG } from "@/data/portfolio";
import type { AppId } from "@/types/os";

interface AboutAppProps {
  onOpenApp: (id: AppId) => void;
}

export function AboutApp({ onOpenApp }: AboutAppProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-5 text-zinc-100 md:p-6">
      {/* Header profile card */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-600/30 via-purple-900/40 to-zinc-900 shadow-[0_12px_30px_-10px_rgba(124,58,237,0.45)]">
          {!imgError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={OWNER_CONFIG.profilePhotoPath}
              alt={OWNER_CONFIG.name}
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-600/40 to-indigo-950 text-center">
              <span className="text-2xl font-bold tracking-tight text-white">BC</span>
              <span className="text-[9px] font-medium tracking-wider text-violet-200/80 uppercase">
                Photo
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold tracking-tight text-white">{OWNER_CONFIG.name}</h2>
            <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-medium text-violet-200">
              @{OWNER_CONFIG.handle}
            </span>
          </div>
          <p className="text-sm text-zinc-300">{OWNER_CONFIG.role}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-violet-400" />
              {OWNER_CONFIG.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-violet-400" />
              JECRC University · 2023–2027
            </span>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <section className="space-y-2 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
        <h3 className="text-xs font-semibold tracking-[0.14em] text-violet-300 uppercase">
          Introduction
        </h3>
        <p className="text-sm leading-relaxed text-zinc-200">{OWNER_CONFIG.intro}</p>
        <p className="pt-1 text-xs text-zinc-500">
          Tip: Place your photo at <code className="rounded bg-white/8 px-1.5 py-0.5 text-zinc-300">public/images/profile.jpg</code> to replace the avatar placeholder above.
        </p>
      </section>

      {/* Education Timeline */}
      <section className="space-y-3 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-violet-400" />
          <h3 className="text-xs font-semibold tracking-[0.14em] text-violet-300 uppercase">
            Education
          </h3>
        </div>

        <div className="relative space-y-4 pl-5">
          <div className="absolute top-1.5 bottom-1.5 left-[7px] w-px bg-gradient-to-b from-violet-400/70 to-transparent" />
          {OWNER_CONFIG.education.map((edu) => (
            <div key={edu.degree} className="relative">
              <span className="absolute top-1.5 -left-5 h-3.5 w-3.5 rounded-full border-2 border-violet-400 bg-[#0f0d16]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-white">{edu.degree}</h4>
                <span className="rounded-full bg-white/8 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                  {edu.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-zinc-300">{edu.institution}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md border border-violet-400/25 bg-violet-500/10 px-2 py-0.5 font-medium text-violet-200">
                  {edu.detail}
                </span>
                <span className="text-zinc-400">{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Current Interests */}
      <section className="space-y-3 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <h3 className="text-xs font-semibold tracking-[0.14em] text-violet-300 uppercase">
            Current Interests
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {OWNER_CONFIG.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/35 hover:bg-violet-500/10"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 pb-2">
        <button
          type="button"
          onClick={() => onOpenApp("resume")}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.85)] transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-400"
        >
          <Download className="h-4 w-4" />
          Download Resume
        </button>
        <button
          type="button"
          onClick={() => onOpenApp("terminal")}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-violet-400/35 hover:bg-white/10 hover:text-white"
        >
          <Terminal className="h-4 w-4 text-violet-300" />
          Open Terminal
        </button>
      </div>
    </div>
  );
}
